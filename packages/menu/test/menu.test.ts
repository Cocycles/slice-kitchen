import { expect, test } from "vitest";
import { heroPizza, renderMenu } from "../src/index.js";

test("lists every topping with its price", () => {
  expect(renderMenu()).toMatch(/cheese\s+\$1\.50/);
});

test("bakes the hero pizza", () => {
  expect(heroPizza().celsius).toBe(280);
});
