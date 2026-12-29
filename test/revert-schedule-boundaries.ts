import { runProofSuites, type ProofSuite } from "./proof-fixture.ts";

/** Cases exercised by this proof script. */
export const proofs = [
  { test: "test/schedule-boundaries.test.ts", mutations: [
    { file: "schedule-files.ts", name: "saved-file reader restored to the control cap", pattern: "producer closure", before: 'kind === "snapshot" ? SCHEDULE_FILE_MAX_BYTES', after: 'kind === "snapshot" ? 262144' },
    { file: "duration-input.ts", name: "producer byte-budget validation removed", pattern: "producer closure", before: '      if (rule.maxJsonBytes !== undefined && Buffer.byteLength(JSON.stringify(result, null, 2)) > rule.maxJsonBytes) throw new DurationInputError(`${path}.encoded_bytes`);', after: "" },
    { file: "schedule-files.ts", name: "read-time growth guard removed", pattern: "all file readers", before: '      if (used > limit) throw new ScheduleFileError("The file is too large.");', after: "" },
    { file: "duration-input.ts", name: "own-entry lookup restored to inherited lookup", pattern: "own-entry semantics", before: 'return record !== undefined && Object.hasOwn(record, key) ? record[key] : undefined;', after: 'return record?.[key];' },
    { file: "drift.ts", name: "calendar comparison restored to inherited lookup", pattern: "own-entry semantics", before: 'const previous = ownDurationValue(before.owners, owner), current = ownDurationValue(after.owners, owner);', after: 'const previous = before.owners[owner], current = after.owners[owner];' },
    { file: "drift.ts", name: "calendar reconstruction restored to prototype setters", pattern: "own-entry semantics", before: 'snapshot: { ...after, owners: Object.fromEntries(owners) },', after: 'snapshot: { ...after, owners: Object.assign({}, Object.fromEntries(owners)) },' },
  ] },
] satisfies readonly ProofSuite[];

runProofSuites(import.meta.url, proofs);
