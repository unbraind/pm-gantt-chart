import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isMainInvocation } from "../scripts/main-invocation.ts";

interface Revert {
  file: string;
  name: string;
  pattern: string;
  before: string;
  after: string;
}

/** Tests and mutations that share the same disposable fixture. */
export interface ProofSuite {
  test: string;
  mutations: readonly Revert[];
  needsPack?: boolean;
}

/** Execute the definitions only when launched as a proof script. */
export function runProofSuites(url: string, suites: readonly ProofSuite[]): void {
  if (!isMainInvocation(process.argv, url)) return;
  for (const { test, mutations, needsPack } of suites) proveReverts(test, mutations, needsPack);
}

/** Find one literal anchor on LF or CRLF checkouts, including overlapping matches. */
export function assertUniqueAnchor(source: string, anchor: string, label: string): { offset: number; length: number } {
  const pattern = anchor.split(/\r?\n/).map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\r?\\n");
  const matches = source.matchAll(new RegExp(`(?=(${pattern}))`, "g"));
  const first = matches.next().value;
  const count = first === undefined ? "none" : matches.next().done ? "one" : "multiple";
  assert.ok(anchor.length > 0 && first?.index !== undefined && count === "one", `${label}: expected one anchor, found ${count}: ${anchor}`);
  return { offset: first.index, length: first[1].length };
}

/** Run each mutation against one focused test in a disposable package copy. */
export function proveReverts(test: string, mutations: readonly Revert[], needsPack = false): void {
  assert.ok(mutations.length > 0, `No mutations selected for ${test}`);
  const root = join(import.meta.dirname, "..");
  const scratch = mkdtempSync(join(tmpdir(), "gantt-revert-"));
  try {
    const sources = readdirSync(root).filter((file) => file.endsWith(".ts"));
    const packFiles = needsPack ? ["dist", "manifest.json", "README.md", "CHANGELOG.md", "LICENSE"] : [];
    for (const path of [...sources, "package.json", "test", "scripts", ...packFiles]) {
      cpSync(join(root, path), join(scratch, path), { recursive: true });
    }
    mkdirSync(join(scratch, ".agents", "pm"), { recursive: true });
    for (const file of ["settings.json", "schema"]) {
      const path = join(".agents", "pm", file);
      cpSync(join(root, path), join(scratch, path), { recursive: true });
    }
    symlinkSync(join(root, "node_modules"), join(scratch, "node_modules"), "dir");
    const patterns = new Set<string>();
    for (const { file, name, pattern, before, after } of mutations) {
      const target = join(scratch, file);
      const original = readFileSync(target, "utf8");
      const { offset, length } = assertUniqueAnchor(original, before, `${name} in ${file}`);
      assert.notEqual(before, after, `${name}: mutation must change the source`);
      try {
        writeFileSync(target, original.slice(0, offset) + after + original.slice(offset + length));
        runProof(scratch, test, pattern, name, true);
      } finally {
        writeFileSync(target, original);
      }
      patterns.add(pattern);
      console.log(`${name}: mutation failed 1/1`);
    }
    for (const pattern of patterns) {
      runProof(scratch, test, pattern, pattern, false);
      console.log(`${pattern}: restored test passed 1/1`);
    }
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

/** Require a test assertion and distinguish it from setup errors or empty selections. */
function runProof(cwd: string, test: string, pattern: string, name: string, reverted: boolean): void {
  const result = spawnSync(process.execPath, ["--test", "--test-reporter=tap", "--test-concurrency=2", `--test-name-pattern=${pattern}`, test], {
    cwd, encoding: "utf8", timeout: 90000,
    env: { ...process.env, PM_TELEMETRY_DISABLED: "1", PM_SENTRY_DISABLED: "1" },
  });
  const output = `${result.stdout}\n${result.stderr}`;
  const detail = `${name} (${reverted ? "mutation" : "current source"}): ${result.error ?? ""}\n${output}`;
  assert.equal(result.status, reverted ? 1 : 0, detail);
  assert.match(output, /^# tests 1$/m, detail);
  const nameOnTap = /^(?:not )?ok 1 - (.+)$/m.exec(output)?.[1] ?? "";
  assert.match(nameOnTap, new RegExp(pattern), detail);
  if (reverted) assert.match(output, /ERR_ASSERTION/, detail);
  else assert.match(output, /^# pass 1$/m, detail);
}
