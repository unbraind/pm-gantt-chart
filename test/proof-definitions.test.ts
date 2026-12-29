import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { join } from "node:path";
import test from "node:test";
import { parse } from "@babel/eslint-parser";
import { assertUniqueAnchor } from "./proof-fixture.ts";
import { proofs as calibration } from "./revert-calibration.ts";
import { proofs as drift } from "./revert-drift.ts";
import { proofs as duration_input } from "./revert-duration-input.ts";
import { proofs as duration_output } from "./revert-duration-output.ts";
import { proofs as resources } from "./revert-resources.ts";
import { proofs as review } from "./revert-review.ts";
import { proofs as schedule_boundaries } from "./revert-schedule-boundaries.ts";
import { proofs as triplicate } from "./revert-triplicate.ts";
import { proofs as uncertainty } from "./revert-uncertainty.ts";
import { proofs as waiting } from "./revert-waiting.ts";

const catalog = {
  "revert-calibration.ts": calibration,
  "revert-drift.ts": drift,
  "revert-duration-input.ts": duration_input,
  "revert-duration-output.ts": duration_output,
  "revert-resources.ts": resources,
  "revert-review.ts": review,
  "revert-schedule-boundaries.ts": schedule_boundaries,
  "revert-triplicate.ts": triplicate,
  "revert-uncertainty.ts": uncertainty,
  "revert-waiting.ts": waiting,
};

/** Read literal top-level node:test names without importing or executing a test file. */
function testNames(source: string): string[] {
  const { body } = parse(stripTypeScriptTypes(source), {
    sourceType: "module", requireConfigFile: false,
    babelOptions: { babelrc: false, configFile: false },
  });
  const names: string[] = [];
  for (const statement of body) {
    if (statement.type !== "ExpressionStatement" || statement.expression.type !== "CallExpression") continue;
    const { callee, arguments: [name] } = statement.expression;
    if (callee.type === "Identifier" && callee.name === "test" && name?.type === "Literal" && typeof name.value === "string") {
      names.push(name.value);
    }
  }
  return names;
}

test("every revert script has current anchors and named tests", () => {
  const root = join(import.meta.dirname, "..");
  const scripts = readdirSync(import.meta.dirname).filter((file) => /^revert-.+\.ts$/.test(file)).sort();
  assert.deepEqual(scripts, Object.keys(catalog).sort(), "register every revert script in the proof catalog");
  const names = new Map<string, string[]>();
  for (const [script, suites] of Object.entries(catalog)) {
    assert.ok(suites.length, `${script}: no proof suites`);
    for (const { test: file, mutations } of suites) {
      assert.ok(mutations.length, `${script}: no mutations for ${file}`);
      if (!names.has(file)) names.set(file, testNames(readFileSync(join(root, file), "utf8")));
      for (const { file: source, before, name, pattern } of mutations) {
        const label = `${script}: ${name}`;
        assertUniqueAnchor(readFileSync(join(root, source), "utf8"), before, `${label} in ${source}`);
        assert.ok(names.get(file)?.some((title) => new RegExp(pattern).test(title)), `${label}: no test in ${file} matches ${pattern}`);
      }
    }
  }
});

test("multiline proof anchors accept CRLF without hiding duplicate anchors", () => {
  const anchor = "first\nsecond";
  const source = "head\r\nfirst\r\nsecond\r\ntail";
  assert.deepEqual(assertUniqueAnchor(source, anchor, "CRLF proof"), { offset: 6, length: 13 });
  assert.throws(() => assertUniqueAnchor(source + "\n" + anchor, anchor, "mixed proof"), /found multiple/);
});
