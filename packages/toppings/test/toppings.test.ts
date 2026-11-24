import { test } from "node:test";
import assert from "node:assert/strict";
import { TOPPINGS, priceOf } from "../src/index.ts";

test("every topping has a price", () => {
  for (const topping of TOPPINGS) assert.ok(priceOf(topping).cents > 0, topping);
});
