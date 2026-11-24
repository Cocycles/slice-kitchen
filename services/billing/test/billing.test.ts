import { test } from "node:test";
import assert from "node:assert/strict";
import { knead } from "@slice/dough";
import { money } from "@slice/money";
import { invoice } from "../src/index.ts";

test("charges the base plus each topping", () => {
  assert.deepEqual(invoice({ dough: knead(250), toppings: ["cheese", "basil"] }), money(1000));
});
