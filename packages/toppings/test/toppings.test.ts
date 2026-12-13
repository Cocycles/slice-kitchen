import { test } from "vitest";
import assert from "node:assert/strict";
import { TOPPINGS, priceOf } from "../src/index.js";

test("every topping has a price", () => {
  for (const topping of TOPPINGS) assert.ok(priceOf(topping).cents > 0, topping);
});
