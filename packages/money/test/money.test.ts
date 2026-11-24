import { test } from "node:test";
import assert from "node:assert/strict";
import { add, format, money } from "../src/index.ts";

test("adds money in the same currency", () => {
  assert.deepEqual(add(money(150), money(50)), money(200));
});

test("refuses to add dollars to euros", () => {
  assert.throws(() => add(money(1), money(1, "EUR")));
});

test("formats cents", () => {
  assert.equal(format(money(1250)), "$12.50");
  assert.equal(format(money(900, "EUR")), "€9.00");
});
