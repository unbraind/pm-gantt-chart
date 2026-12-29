/** Statuses of the project's own, and the pm that a chart is read with. */
import assert from "node:assert/strict";
import { chmodSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { resolveRuntimeStatusRegistry } from "@unbrained/pm-cli/sdk";
import { runningPm } from "../running-pm.ts";
import { statusPhase } from "../status.ts";
import { packedTracker } from "./tracker-fixture.ts";

const ROOT = resolve(import.meta.dirname, "..");
const CLI = join(ROOT, "node_modules", "@unbrained", "pm-cli", "dist", "cli.js");

test("a status of the project's own is drawn by its role", async (t) => {
  const { bin, invoke: pm, root } = await packedTracker(t, "own");
  const used = join(root, "other-pm-used");
  // Another pm comes first on the PATH. It must not be used.
  rmSync(join(bin, "pm"));
  writeFileSync(join(bin, "pm"), `#!/bin/sh\n: > '${used}'\nexit 1\n`);
  chmodSync(join(bin, "pm"), 0o755);
  assert.equal(pm(["schema", "add-status", "review", "--role", "active"]).status, 0);
  assert.equal(pm(["schema", "add-status", "shipped", "--role", "terminal"]).status, 0);
  for (const [title, status] of [["Look at it", "review"], ["Sent out", "shipped"], ["Waiting", "open"]]) {
    const { id } = JSON.parse(pm(["create", "Task", title!, "--description", "d", "--json"]).stdout) as { id: string };
    assert.equal(pm(["update", id, "--status", status!]).status, 0);
  }

  const mermaid = pm(["gantt", "export", "--format", "mermaid"]).stdout;
  assert.match(mermaid, /Look at it \[own-\w+\] \(review\) :active,/);
  assert.match(mermaid, /Sent out \[own-\w+\] \(shipped\) :done,/);
  assert.match(mermaid, /Waiting \[own-\w+\] \(open\) :t\d/);
  assert.equal((JSON.parse(pm(["gantt", "--status", "review", "--json"]).stdout) as { itemCount: number }).itemCount, 1);
  const typo = pm(["gantt", "--status", "revew"]);
  assert.equal(typo.status, 2);
  assert.match(typo.stderr, /Unknown --status "revew"\. Valid: .*review \| shipped \| all\./);
  assert.ok(!existsSync(used), "the chart is read with the pm that runs the command");
});

test("each role has a phase, and the statuses of pm keep theirs", () => {
  const registry = resolveRuntimeStatusRegistry({ statuses: [
    { id: "review", roles: ["active"] }, { id: "waiting", roles: ["blocked"] }, { id: "idea", roles: ["draft"] },
    { id: "shipped", roles: ["terminal"] }, { id: "dropped", roles: ["terminal", "terminal_canceled"] },
  ] } as unknown as Parameters<typeof resolveRuntimeStatusRegistry>[0]);
  assert.deepEqual(["review", "waiting", "idea", "shipped", "dropped", "unknown", "closed", "in_progress"].map((status) => statusPhase(status, registry)),
    ["in_progress", "blocked", "draft", "closed", "canceled", "open", "closed", "in_progress"]);
});

test("the running pm is started, or the one of the PATH outside of pm", () => {
  assert.deepEqual(runningPm(CLI), { command: process.execPath, prefix: [CLI] });
  assert.deepEqual(runningPm(import.meta.filename), { command: "pm", prefix: [] });
  assert.deepEqual(runningPm(join(ROOT, "missing.js")), { command: "pm", prefix: [] });
});
