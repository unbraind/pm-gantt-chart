import { proveReverts } from "./proof-fixture.ts";

proveReverts("test/waiting.test.ts", [
  { file: "waiting.ts", name: "elapsed ignores declared wait", pattern: "two hours plus two days", before: "add(effortMinutes, waitMinMinutes)", after: "effortMinutes" },
  { file: "waiting.ts", name: "missing upper wait becomes zero", pattern: "missing bounds and effort", before: "wait.maxMinutes ?? null", after: "wait.maxMinutes ?? 0" },
  { file: "waiting.ts", name: "native status names replace registry roles", pattern: "SDK registry roles", before: "registry.terminal_statuses.has(normalizeStatusInput(item.status, registry) ?? item.status)", after: 'item.status === "closed"' },
]);
