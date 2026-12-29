import { proveReverts } from "./proof-fixture.ts";

const mutations = [
  { file: "index.ts", name: "SVG loses Triplicate styles", pattern: "real tracker states", before: "${brandCss}${paintRules('light', ':root')}", after: "${paintRules('light', ':root')}" },
  { file: "index.ts", name: "HTML loses Triplicate styles", pattern: "real tracker states", before: "  ${brandCss}\n", after: "" },
  { file: "index.ts", name: "Mermaid loses Triplicate styles", pattern: "real tracker states", before: "mermaidBrand(brandCss +", after: 'mermaidBrand("" +' },
  { flag: "--portable", file: "index.ts", name: "standalone SVG retains unresolved paints", pattern: "standalone SVG retains literal", before: "return literal.replace('</svg>', paints + '</svg>');", after: "return parts.join('\\n');" },
  { flag: "--glyphs", file: "index.ts", name: "standalone SVG drops visible glyphs", pattern: "standalone SVG retains literal", before: "return literal.replace('</svg>', paints + '</svg>');", after: "return literal.replace('</svg>', paints + '</svg>').replace(/<text\\b[\\s\\S]*?<\\/text>/gu, '');" },
  { flag: "--labels", file: "index.ts", name: "SVG labels retain partial words", pattern: "SVG labels", before: "return (boundary < 0 ? '' : prefix.slice(0, boundary).trimEnd()) + '…';", after: "return prefix + '…';" },
];
const flag = process.argv[2];
proveReverts("test/triplicate-visuals.test.ts", flag === undefined ? mutations : mutations.filter((mutation) => mutation.flag === flag));
