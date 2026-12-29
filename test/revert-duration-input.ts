import { proveReverts } from "./proof-fixture.ts";

proveReverts("test/duration-input.test.ts", [{
  file: "duration-input.ts", name: "sparse empirical population bypasses validation", pattern: "review 179: sparse",
  before: 'case "array": {', after: 'case "array": {\n      if (path.endsWith(".values")) return value;',
}]);
