import { proveReverts } from "./proof-fixture.ts";

proveReverts("test/triplicate-visuals.test.ts", [
  { file: "index.ts", name: "literal text ink missing", pattern: "SVG text inherits", before: 'fill="var(--pm-carbon)" role="img"', after: 'role="img"' },
  { file: "index.ts", name: "critical row title missing", pattern: "SVG row titles", before: "${row.critical ? ' · critical path' : ''}</title>", after: "</title>" },
  { file: "index.ts", name: "legend width omitted from canvas sizing", pattern: "all five status legend", before: ", PAD * 2 + (brandStatuses.length - 1) * LEGEND_STEP + LEGEND_CHIP_W", after: "" },
]);
proveReverts("test/brand-values.test.ts", [{
  file: "scripts/brand-values.ts", name: "default-root brand check rewrites shared source", pattern: "the build gate fails",
  before: 'args.includes("--check"));', after: 'args.includes("--check") && args[0] !== "--check");',
}]);
