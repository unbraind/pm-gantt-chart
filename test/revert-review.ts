import { runProofSuites, type ProofSuite } from "./proof-fixture.ts";

/** Cases exercised by this proof script. */
export const proofs = [
  { test: "test/triplicate-visuals.test.ts", mutations: [
    { file: "index.ts", name: "literal text ink missing", pattern: "SVG text inherits", before: 'fill="var(--pm-carbon)" role="img"', after: 'role="img"' },
    { file: "index.ts", name: "critical row title missing", pattern: "SVG row titles", before: "${row.critical ? ' · critical path' : ''}</title>", after: "</title>" },
    { file: "index.ts", name: "legend width omitted from canvas sizing", pattern: "all five status legend", before: ", PAD * 2 + (brandStatuses.length - 1) * LEGEND_STEP + LEGEND_CHIP_W", after: "" },
  ] },
  { test: "test/brand-values.test.ts", mutations: [{
    file: "scripts/brand-values.ts", name: "default-root brand check rewrites shared source", pattern: "the build gate fails",
    before: 'args.includes("--check"));', after: 'args.includes("--check") && args[0] !== "--check");',
  }] },
] satisfies readonly ProofSuite[];

runProofSuites(import.meta.url, proofs);
