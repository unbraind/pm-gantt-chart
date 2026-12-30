import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test, { type TestContext } from "node:test";
import { PmClient } from "@unbrained/pm-cli/sdk";
import { projectChangelog } from "../scripts/pm-changelog.ts";

const repo = resolve(import.meta.dirname, "..");
const manifest = JSON.parse(readFileSync(join(repo, "package.json"), "utf8")) as { scripts: Record<string, string> };
const releaseDay = "2026-11-05";
const releaseTimestamp = `${releaseDay}T12:00:00Z`;

/** Run the package's actual configured commands in an isolated SDK tracker. */
async function fixture(t: TestContext, { git = true, pinReleaseDate = false } = {}) {
  const root = mkdtempSync(join(tmpdir(), "gantt-changelog-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  symlinkSync(join(repo, "node_modules"), join(root, "node_modules"), "junction");
  symlinkSync(join(repo, "scripts"), join(root, "scripts"), "junction");
  // Daily Release can pin the manifest to the real release date before running tests.
  // Match that fallback to the synthetic tag date while keeping the configured date mode.
  const scripts = Object.fromEntries(Object.entries(manifest.scripts).map(([name, script]) => [
    name, script.replace(/(?<=\s)--date-(?:from-version|fallback[ \t]+\d{4}-\d{2}-\d{2})(?=\s|$)/gu,
      flag => pinReleaseDate || flag.startsWith("--date-fallback") ? `--date-fallback ${releaseDay}` : flag),
  ]));
  writeFileSync(join(root, "package.json"), JSON.stringify({ version: "2026.11.5", scripts }));
  const sdk = new PmClient({ cwd: root, pmRoot: join(root, ".agents/pm"), author: "fixture" });
  await sdk.init("fixture", { defaults: true, mergeFence: false, agentGuidance: "skip" });
  let releaseDate = releaseTimestamp;
  /** Explicit fixture identity makes the tests independent of global git configuration. */
  const runGit = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8",
    env: { ...process.env, GIT_AUTHOR_NAME: "Fixture", GIT_AUTHOR_EMAIL: "fixture@example.test",
      GIT_COMMITTER_NAME: "Fixture", GIT_COMMITTER_EMAIL: "fixture@example.test",
      GIT_AUTHOR_DATE: releaseDate, GIT_COMMITTER_DATE: releaseDate } });
  if (git) runGit("init", "--quiet");
  /** Exercise the scripts rather than a test-owned copy of their generator options. */
  const run = (name = "changelog:full", ...args: string[]) => spawnSync("npm", ["run", "--silent", name, "--", ...args],
    { cwd: root, encoding: "utf8", env: { ...process.env, PM_PATH: join(root, ".agents/pm"),
      GITHUB_STEP_SUMMARY: join(root, "step-summary.md") } });
  /** Capture the real native tracker at a release boundary. */
  const commit = (date = releaseTimestamp) => {
    releaseDate = date;
    runGit("add", "package.json", ".agents/pm");
    runGit("commit", "--quiet", "--allow-empty", "-m", "Fixture release");
  };
  return { root, sdk, run, runGit, commit };
}

/** Check the generated file, preview, checks, prepend and notes across the tagging boundary. */
async function assertEmptyReleaseIsStable(t: TestContext, pinReleaseDate: boolean): Promise<void> {
  const f = await fixture(t, { pinReleaseDate });
  f.commit("2026-11-04T12:00:00Z");
  f.runGit("tag", "v2026.11.04");
  f.commit();
  const before = f.run();
  assert.equal(before.status, 0, before.stderr);
  const expected = readFileSync(join(f.root, "CHANGELOG.md"), "utf8");
  assert.match(expected, /## 2026\.11\.5 - 2026-11-05\n\nNo changes\./);
  assert.match(expected, /## 2026\.11\.4 - [^\n]+\n\nNo changes\./);
  f.runGit("tag", "v2026.11.05");
  const after = f.run("changelog:full", "--stdout");
  assert.equal(after.status, 0, after.stderr);
  assert.equal(after.stdout, expected, "adding only the matching release tag must preserve the rendered bytes");
  const check = f.run("changelog:check");
  assert.equal(check.status, 0, check.stderr);
  const preview = f.run("changelog:check", "--stdout");
  assert.equal(preview.status, 0, preview.stderr);
  assert.equal(preview.stdout, expected);
  assert.equal(f.run().status, 0);
  assert.equal(readFileSync(join(f.root, "CHANGELOG.md"), "utf8"), expected);
  assert.equal(f.run("changelog").status, 0);
  assert.equal(readFileSync(join(f.root, "CHANGELOG.md"), "utf8"), expected);
  const notes = f.run("release:notes");
  assert.equal(notes.status, 0, notes.stderr);
  assert.equal(notes.stdout, expected.slice(0, expected.indexOf("## 2026.11.4")).trimEnd() + "\n");
  assert.equal(readFileSync(join(f.root, "step-summary.md"), "utf8"), notes.stdout);
}

test("empty pending work stays byte-identical before and after the matching release tag", async t => {
  await assertEmptyReleaseIsStable(t, false);
  const noGit = await fixture(t, { git: false });
  writeFileSync(join(noGit.root, "CHANGELOG.md"), "Keep this artifact.\n");
  const refused = noGit.run();
  assert.notEqual(refused.status, 0);
  assert.match(refused.stderr, /git|repository/i);
  assert.equal(readFileSync(join(noGit.root, "CHANGELOG.md"), "utf8"), "Keep this artifact.\n");
});

test("empty pending work stays byte-identical with a release-prepared date fallback", async t => {
  await assertEmptyReleaseIsStable(t, true);
});

test("pending-only drift passes read-only, but strict and versioned checks fail", async t => {
  const f = await fixture(t);
  await f.sdk.create({ id: "shipped", type: "Issue", title: "Preserve historical attribution", status: "closed",
    closeReason: "Delivered fixture behavior", release: "2026.11.5", unset: ["parent", "goal", "objective", "sprint"] });
  f.commit();
  f.runGit("tag", "v2026.11.05");
  assert.equal(f.run().status, 0);
  assert.doesNotMatch(readFileSync(join(f.root, "CHANGELOG.md"), "utf8"), /## Unreleased/);
  await f.sdk.create({ id: "pending", type: "Issue", title: "Preserve pending work", status: "closed",
    closeReason: "Delivered pending fixture behavior", unset: ["parent", "goal", "objective", "sprint", "release"] });
  const generated = f.run();
  assert.equal(generated.status, 0, generated.stderr);
  const expected = readFileSync(join(f.root, "CHANGELOG.md"), "utf8");
  const [pending, historical] = expected.split("## 2026.11.5 - 2026-11-05");
  assert.match(pending, /## Unreleased/);
  assert.match(pending, /Preserve pending work/);
  assert.doesNotMatch(pending, /Preserve historical attribution/);
  assert.match(historical, /Preserve historical attribution/);
  assert.doesNotMatch(historical, /Preserve pending work/);
  assert.equal(f.run("changelog:check").status, 0);
  const output = join(f.root, "CHANGELOG.md");
  const stalePending = expected.replace("Preserve pending work", "Stale pending work");
  const staleVersioned = expected.replace("Preserve historical attribution", "Stale historical attribution");
  for (const { content, script, flags, status, diagnostic } of [
    { content: stalePending, script: "changelog:check", flags: [], status: 0, diagnostic: /pending_only/ },
    { content: stalePending, script: "changelog:full", flags: ["--check-pending"], status: 1, diagnostic: /out of date/ },
    { content: staleVersioned, script: "changelog:check", flags: [], status: 1, diagnostic: /out of date/ },
  ]) {
    writeFileSync(output, content);
    const result = f.run(script, ...flags);
    assert.equal(result.status, status, result.stderr);
    assert.match(result.stderr, diagnostic);
    assert.equal(result.stdout, "");
    assert.equal(readFileSync(output, "utf8"), content);
  }
});

test("checked drift preserves the normalized step summary without writing the changelog", async t => {
  const f = await fixture(t);
  f.commit();
  f.runGit("tag", "v2026.11.05");
  const generated = f.run();
  assert.equal(generated.status, 0, generated.stderr);
  const output = join(f.root, "CHANGELOG.md"), summary = join(f.root, "step-summary.md");
  const expected = readFileSync(output, "utf8");
  assert.doesNotMatch(expected, /## Unreleased/);
  assert.equal(existsSync(summary), false, "callers without the flag do not create a summary");
  writeFileSync(output, "Stale artifact.\n");
  const stale = f.run("changelog:check", "--github-step-summary");
  assert.equal(stale.status, 1, stale.stderr);
  assert.match(stale.stderr, /out of date/);
  assert.equal(readFileSync(output, "utf8"), "Stale artifact.\n");
  assert.equal(existsSync(summary), true, "failed checks must still append their generated summary");
  assert.equal(readFileSync(summary, "utf8"), expected);
  unlinkSync(output);
  const missing = f.run("changelog:check", "--github-step-summary");
  assert.equal(missing.status, 1, missing.stderr);
  assert.match(missing.stderr, /out of date/);
  assert.equal(existsSync(output), false, "checking a missing artifact must not create it");
  assert.equal(readFileSync(summary, "utf8"), expected.repeat(2));
  writeFileSync(output, expected);
  const current = f.run("changelog:check", "--github-step-summary");
  assert.equal(current.status, 0, current.stderr);
  assert.equal(readFileSync(output, "utf8"), expected);
  assert.equal(readFileSync(summary, "utf8"), expected.repeat(3), "each check appends exactly once");
});

test("output overrides use generator aliases and last-option precedence without touching the default artifact", async t => {
  const f = await fixture(t);
  const output = join(f.root, "CHANGELOG.md");
  // Alternate destinations share the committed canonical history.
  const expected = "# Changelog\n\n## 2026.11.5 - 2026-11-05\n\nNo changes.\n";
  writeFileSync(output, expected);
  f.runGit("add", "CHANGELOG.md");
  f.commit();
  f.runGit("tag", "v2026.11.05");
  assert.equal(f.run().status, 0);
  assert.equal(readFileSync(output, "utf8"), expected);
  writeFileSync(output, "Preserve default artifact.\n");
  const cases = [
    { args: ["-o", "short.md"], file: "short.md" },
    { args: ["-o=short-equals-only.md"], file: "short-equals-only.md" },
    { args: ["--output", "first.md", "--output", "last.md"], file: "last.md" },
    { args: ["--output=equals-first.md", "--output", "split-last.md"], file: "split-last.md" },
    { args: ["--output", "split-first.md", "--output=equals-last.md"], file: "equals-last.md" },
    { args: ["--output=first-equals.md", "-o=short-equals.md", "--output=last-equals.md"], file: "last-equals.md" },
    { args: ["-o", "-o"], file: "-o" },
  ];
  for (const entry of cases) {
    const generated = f.run("changelog:full", ...entry.args);
    assert.equal(generated.status, 0, generated.stderr);
    assert.equal(existsSync(join(f.root, entry.file)), true, "the last output option selects the destination");
    assert.equal(readFileSync(join(f.root, entry.file), "utf8"), expected);
    assert.equal(readFileSync(output, "utf8"), "Preserve default artifact.\n");
    const checked = f.run("changelog:check", ...entry.args);
    assert.equal(checked.status, 0, checked.stderr);
    writeFileSync(join(f.root, entry.file), "Stale override.\n");
    const stale = f.run("changelog:check", ...entry.args);
    assert.equal(stale.status, 1, stale.stderr);
    assert.match(stale.stderr, /out of date/);
    assert.equal(readFileSync(join(f.root, entry.file), "utf8"), "Stale override.\n");
  }
  assert.equal(existsSync(join(f.root, "first.md")), false);
  assert.equal(existsSync(join(f.root, "first-equals.md")), false);
  assert.equal(existsSync(join(f.root, "short-equals.md")), false);
  assert.equal(existsSync(join(f.root, "equals-first.md")), false);
  assert.equal(existsSync(join(f.root, "split-first.md")), false);
  const titled = f.run("changelog:full", "--title", "-o", "--output", "titled.md");
  assert.equal(titled.status, 0, titled.stderr);
  assert.equal(readFileSync(join(f.root, "titled.md"), "utf8"), expected.replace(/^# [^\n]+/, "# -o"));
  assert.equal(readFileSync(output, "utf8"), "Preserve default artifact.\n");
  for (const args of [["--output"], ["-o"], ["--output="], ["-o="], ["--output", "--check"]]) {
    const invalid = f.run("changelog:full", ...args);
    assert.notEqual(invalid.status, 0);
    assert.match(invalid.stderr, /requires a value/);
    assert.equal(readFileSync(output, "utf8"), "Preserve default artifact.\n");
  }
});

test("forwarded pm arguments retain flag-shaped values instead of enabling wrapper flags", async t => {
  const f = await fixture(t);
  f.commit();
  f.runGit("tag", "v2026.11.05");
  // Give tag verification a reachable remote inside the fixture so stderr isolates the PM refusal.
  f.runGit("remote", "add", "origin", ".");
  writeFileSync(join(f.root, "CHANGELOG.md"), "Preserve default artifact.\n");
  const refused = f.run("changelog:full", "--pm-arg", "--github-step-summary");
  assert.notEqual(refused.status, 0);
  assert.equal(refused.stdout, "");
  const diagnostic = JSON.parse(refused.stderr) as { code: string; refusal: { surface: string } };
  assert.equal(diagnostic.code, "unknown_option");
  assert.equal(diagnostic.refusal.surface, "--github-step-summary");
  assert.equal(readFileSync(join(f.root, "CHANGELOG.md"), "utf8"), "Preserve default artifact.\n");
  assert.equal(existsSync(join(f.root, "step-summary.md")), false);
});

test("a changelog run that cannot start or is killed does not count as success", (t) => {
  const root = mkdtempSync(join(tmpdir(), "gantt-changelog-failure-"));
  const { GITHUB_STEP_SUMMARY: summary, NODE_OPTIONS: nodeOptions } = process.env;
  t.after(() => {
    rmSync(root, { recursive: true, force: true });
    if (summary === undefined) delete process.env.GITHUB_STEP_SUMMARY; else process.env.GITHUB_STEP_SUMMARY = summary;
    if (nodeOptions === undefined) delete process.env.NODE_OPTIONS; else process.env.NODE_OPTIONS = nodeOptions;
  });
  delete process.env.GITHUB_STEP_SUMMARY;
  assert.throws(() => projectChangelog(["--github-step-summary"], root), /requires GITHUB_STEP_SUMMARY/);
  assert.throws(() => projectChangelog([], join(root, "missing")), { code: "ENOENT" });
  writeFileSync(join(root, "killed.cjs"), "process.kill(process.pid, 'SIGKILL');");
  process.env.NODE_OPTIONS = `--require ${JSON.stringify(join(root, "killed.cjs"))}`;
  assert.equal(projectChangelog([], root), 1);
});
