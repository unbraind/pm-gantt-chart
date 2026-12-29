/** Statuses of the project's own, and the pm that a chart is read with. */
import assert from "node:assert/strict";
import { chmodSync, existsSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { resolveRuntimeStatusRegistry } from "@unbrained/pm-cli/sdk";
import { buildRows, completionIntervals, renderGantt, renderSvg, resolveGanttOptions } from "../index.ts";
import { runningPm } from "../running-pm.ts";
import { cutText, isFinished, shortStatus, statusPhase } from "../status.ts";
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
  assert.match(pm(["gantt"]).stdout, /Look at it \(review\) +▶/, "the terminal chart names the status too");
  const typo = pm(["gantt", "--status", "revew"]);
  assert.equal(typo.status, 2);
  assert.match(typo.stderr, /Unknown --status "revew"\. Valid: .*review \| shipped \| all\./);
  assert.ok(!existsSync(used), "the chart is read with the pm that runs the command");
});

test("each role has a phase, also for the statuses of pm", () => {
  const registry = resolveRuntimeStatusRegistry({ statuses: [
    { id: "review", roles: ["active"] }, { id: "waiting", roles: ["blocked"] }, { id: "idea", roles: ["draft"] },
    { id: "shipped", roles: ["terminal"] }, { id: "dropped", roles: ["terminal", "terminal_canceled"] },
    { id: "open", roles: ["active", "default_open"] }, { id: "in_progress", roles: ["active"] }, { id: "closed", roles: ["active"] },
  ] } as unknown as Parameters<typeof resolveRuntimeStatusRegistry>[0]);
  // A project can also give a status of pm another role: here closed is active.
  assert.deepEqual(["review", "waiting", "idea", "shipped", "dropped", "unknown", "open", "in_progress", "closed"].map((status) => statusPhase(status, registry)),
    ["in_progress", "blocked", "draft", "closed", "canceled", "open", "open", "in_progress", "in_progress"]);
});

test("the plans leave out what a status of the project's own calls finished", () => {
  const items = [{ id: "done", title: "Sent out", status: "shipped", phase: "closed" as const }, { id: "todo", title: "Look at it", status: "review", phase: "in_progress" as const }]
    .map((item) => ({ ...item, estimated_minutes: 480 }));
  const plan = completionIntervals(items, { from: "2026-01-05", seed: 1 });
  assert.ok(plan.ok, JSON.stringify(plan));
  assert.deepEqual(plan.items!.map(({ id }) => id), ["todo"]);
  assert.deepEqual(["closed", "canceled", "open", "review"].map((status) => isFinished({ status })), [true, true, false, false]);
  assert.equal(isFinished({ status: "closed", phase: "" as "open" }), true, "a phase that is none does not count");
});

test("the charts name long statuses so that they stay apart", () => {
  const opts = resolveGanttOptions({ from: "2026-06-01", weeks: "4" });
  const items = [["a", "waiting_for_customer"], ["b", "waiting_for_approval"]].map(([id, status]) => ({ id: id!, title: "Ask", status: status!, phase: "blocked" as const, deadline: "2026-06-10" }));
  const rows = buildRows(items, opts, opts.windowStart);
  const chart = renderGantt(rows, opts, opts.windowStart);
  assert.match(chart, /Ask \(waitin…stomer\)/);
  assert.match(chart, /Ask \(waitin…proval\)/);
  const svg = renderSvg(rows, opts, opts.windowStart);
  assert.match(svg, / textLength="88" lengthAdjust="spacingAndGlyphs"[^>]*>waiting_for_customer<\/text>/);
  assert.equal(shortStatus("waiting_for_🚀review", 15), "waiting…🚀review", "a character is never cut in half");
  const emoji = buildRows([{ ...items[0]!, title: "1234567😀 and more" }], opts, opts.windowStart);
  assert.match(renderGantt(emoji, opts, opts.windowStart), /1234567 *\(waitin…stomer\)/);
  assert.deepEqual([cutText("😀".repeat(24), 24), cutText("ab😀", 3), cutText("ab😀", 4)], ["😀".repeat(12), "ab", "ab😀"]);
  assert.match(svg, /<title>Ask · waiting_for_customer<\/title>/, "the full name stays in the title of the row");
});

test("the running pm is started, or the one of the PATH outside of pm", () => {
  assert.deepEqual(runningPm(CLI), { command: process.execPath, prefix: [CLI] });
  assert.deepEqual(runningPm(import.meta.filename), { command: "pm", prefix: [] });
  assert.deepEqual(runningPm(join(ROOT, "missing.js")), { command: "pm", prefix: [] });
});
