import { runProofSuites, type ProofSuite } from "./proof-fixture.ts";

/** Cases exercised by this proof script. */
export const proofs = [
  { test: "test/duration-input.test.ts", mutations: [{
    file: "duration-input.ts", name: "sparse empirical population bypasses validation", pattern: "review 179: sparse",
    before: 'case "array": {', after: 'case "array": {\n      if (path.endsWith(".values")) return value;',
  }] },
] satisfies readonly ProofSuite[];

runProofSuites(import.meta.url, proofs);
