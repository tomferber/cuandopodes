import { expect, test } from "vitest";
import { formatPesos } from "./format-pesos";

test("shows pesos with a dot for thousands and no cents", () => {
  // \u00a0 is a non-breaking space. It keeps "$" and the number on the same line.
  expect(formatPesos(15000)).toBe("$\u00a015.000");
});
