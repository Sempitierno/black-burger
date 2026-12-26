import { expect, test } from "vitest";
import { formatCLP } from "./format";

test.each([
  [0, "$0"],
  [990, "$990"],
  [8990, "$8.990"],
  [12500, "$12.500"],
  [1234567, "$1.234.567"],
])("formatCLP(%i) → %s", (precio, esperado) => {
  expect(formatCLP(precio)).toBe(esperado);
});
