import { test } from "node:test";
import assert from "node:assert/strict";
import { knead, rest } from "@cocycles/slice.dough";
import { BurntPizzaError, bake } from "../src/index.ts";

test("bakes a rested pizza", () => {
  const hot = bake({ dough: rest(knead(250)), toppings: ["cheese", "basil"] });
  assert.equal(hot.celsius, 250);
});

test("burns dough that never rested", () => {
  assert.throws(() => bake({ dough: knead(250), toppings: ["cheese"] }), BurntPizzaError);
});

test("bakes pineapple hotter", () => {
  const hot = bake({ dough: rest(knead(250)), toppings: ["cheese", "pineapple"] }, 280);
  assert.equal(hot.celsius, 280);
});
