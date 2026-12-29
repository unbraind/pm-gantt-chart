import { runProofSuites, type ProofSuite } from "./proof-fixture.ts";

const mutations = [
  { file: "resources.ts", name: "dangling forward relationship validation is removed", pattern: "dangling forward relationships refuse", before: "const invalidReferences = corpus.some((item) => (item.dependencies ?? []).some((dependency) => !ids.has(dependency.id)));", after: "const invalidReferences = false;" },
  { file: "duration-input.ts", name: "non-string horizon values are coerced", pattern: "non-string horizon values return", before: '    case "string":\n      if (typeof value !== "string"', after: '    case "string":\n      if (path === "resources.options.from" || path === "resources.options.through") value = String(value);\n      if (typeof value !== "string"' },
  { file: "resources.ts", name: "unlimited parallel effort replaces shared capacity", pattern: "resource contention delays", before: "Math.min(task.minutes - task.allocatedMinutes, available)", after: "task.minutes - task.allocatedMinutes" },
  { file: "resources.ts", name: "weekends become working days", pattern: "resource contention delays", before: "calendar.weekdays.includes(date.weekday) && !calendar.holidays.includes(date.date)", after: "!calendar.holidays.includes(date.date)" },
  { file: "resources.ts", name: "overload witnesses disappear", pattern: "overloads have independent", before: "if (requiredMinutes > availableMinutes)", after: "if (false)" },
  { file: "resources.ts", name: "source revision guard is removed", pattern: "explicit application requires", before: "if (result.revision !== choice.expectedRevision)", after: "if (false)" },
  { file: "resources.ts", name: "target revision guard is removed", pattern: "packed CLI runs", before: 'match: { key: "updated_at", value: choice.targetRevision },', after: "" },
];
/** All cases, including those available through focused command-line filters. */
export const proofs = [{ test: "test/resources.test.ts", mutations }] satisfies readonly ProofSuite[];

const names = process.argv.slice(2);
const selected = mutations.filter(({ name }) => names.length === 0 || names.some((filter) => name.includes(filter)));
runProofSuites(import.meta.url, [{ ...proofs[0], mutations: selected, needsPack: selected.some(({ pattern }) => pattern === "packed CLI runs") }]);
