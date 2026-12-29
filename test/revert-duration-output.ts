import { proveReverts } from "./proof-fixture.ts";

proveReverts("test/duration-output.test.ts", [{
  file: "duration-input.ts", name: "output guard accepts an unrepresentable completion date", pattern: "output guard refuses",
  before: "    parse(rule, value, kind);", after: "",
}]);
