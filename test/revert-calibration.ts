import { runProofSuites, type ProofSuite } from "./proof-fixture.ts";

/** Cases exercised by this proof script. */
export const proofs = [
  { test: "test/calibration.test.ts", mutations: [
    { file: "calibration.ts", before: "accepted.length < options.minimumSamples", after: "false", pattern: "compares start estimates", name: "sample-floor refusal removed" },
    { file: "calibration.ts", before: 'if (reopened) return { reason: "reopened" };', after: '', pattern: "discloses conservative exclusions", name: "reopened episodes retained" },
    { file: "calibration.ts", before: 'if (canceled) return { reason: "canceled" };', after: '', pattern: "discloses conservative exclusions", name: "cancellation exclusion removed" },
    { file: "calibration.ts", before: "minutes: state.metadata.estimated_minutes", after: "minutes: 1", pattern: "compares start estimates", name: "start estimate comparison removed" },
    { file: "calibration.ts", before: "Math.ceil(probability * accepted.length) - 1", after: "0", pattern: "compares start estimates", name: "quantile algorithm replaced with minimum" },
    { file: "calibration.ts", before: "JSON.stringify(corpus) !== JSON.stringify(after)", after: "false", pattern: "every SDK read boundary", name: "current revision validation removed" },
    { file: "uncertainty.ts", before: "estimate.values[Math.floor(random() * estimate.values.length)]", after: "estimate.values[0]", pattern: "empirical scenario adoption", name: "empirical sampling replaced with fixed minimum" },
  ] },
] satisfies readonly ProofSuite[];

runProofSuites(import.meta.url, proofs);
