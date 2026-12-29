import { runProofSuites, type ProofSuite } from "./proof-fixture.ts";

/** Cases exercised by this proof script. */
export const proofs = [
  { test: "test/drift.test.ts", mutations: [
    { file: "drift.ts", name: "drift comparison restored to unsupported baseline", pattern: "one estimate change", before: '  const checked = validateDurationInput("drift",',
      after: '  return { ok: false, code: "invalid_scenario", message: "Schedule drift is unavailable.", remedy: "Compare the scenarios manually." };\n  const checked = validateDurationInput("drift",' },
    { file: "drift.ts", name: "individual causal replays removed", pattern: "one estimate change", before: "const edits = reversals(before, after);", after: "const edits: Reversal[] = [];" },
    { file: "drift.ts", name: "unchanged reference collapse removed", pattern: "^unchanged finishes", before: "unchanged.push(row.id);", after: "" },
    { file: "drift.ts", name: "SDK roles replaced by status-name guessing", pattern: "capture producer uses SDK registry roles", before: 'registry.terminal_statuses.has(item.status) ? "terminal" : registry.active_statuses.has(item.status) ? "active" : "unknown"', after: 'item.status === "closed" ? "terminal" : "active"' },
  ] },
] satisfies readonly ProofSuite[];

runProofSuites(import.meta.url, proofs);
