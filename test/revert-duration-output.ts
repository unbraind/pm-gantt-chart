import { runProofSuites, type ProofSuite } from "./proof-fixture.ts";

/** Cases exercised by this proof script. */
export const proofs = [
  { test: "test/duration-output.test.ts", mutations: [{
    file: "duration-input.ts", name: "output guard accepts an unrepresentable completion date", pattern: "output guard refuses",
    before: "    parse(rule, value, kind);", after: "",
  }] },
] satisfies readonly ProofSuite[];

runProofSuites(import.meta.url, proofs);
