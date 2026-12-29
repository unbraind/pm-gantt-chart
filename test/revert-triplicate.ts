import { runProofSuites, type ProofSuite } from "./proof-fixture.ts";

const mutations = [
  { file: "index.ts", name: "SVG loses Triplicate styles", pattern: "real tracker states", before: "${brandCss}${paintRules('light', ':root')}", after: "${paintRules('light', ':root')}" },
  { file: "index.ts", name: "HTML loses Triplicate styles", pattern: "real tracker states", before: "  ${brandCss}\n", after: "" },
  { file: "index.ts", name: "Mermaid loses Triplicate styles", pattern: "real tracker states", before: "mermaidBrand(brandCss +", after: 'mermaidBrand("" +' },
  { flag: "--portable", file: "index.ts", name: "standalone SVG retains unresolved paints", pattern: "standalone SVG retains literal", before: "return literal.replace('</svg>', paints + '</svg>');", after: "return parts.join('\\n');" },
  { flag: "--glyphs", file: "index.ts", name: "standalone SVG drops visible glyphs", pattern: "standalone SVG retains literal", before: "return literal.replace('</svg>', paints + '</svg>');", after: "return literal.replace('</svg>', paints + '</svg>').replace(/<text\\b[\\s\\S]*?<\\/text>/gu, '');" },
  { flag: "--labels", file: "index.ts", name: "SVG labels retain partial words", pattern: "SVG labels", before: "return (boundary < 0 ? '' : prefix.slice(0, boundary).trimEnd()) + '…';", after: "return prefix + '…';" },
];
/** All cases, including those available through focused command-line filters. */
export const proofs = [{ test: "test/triplicate-visuals.test.ts", mutations }] satisfies readonly ProofSuite[];

const flag = process.argv[2];
const selected = flag === undefined ? mutations : mutations.filter((mutation) => mutation.flag === flag);
runProofSuites(import.meta.url, [{ ...proofs[0], mutations: selected }]);
