import { test } from "node:test";
import assert from "node:assert/strict";
import { heroPizza, renderMenu } from "../src/index.ts";

test("lists every topping with its price", () => {
  assert.match(renderMenu(), /cheese\s+\$1\.50/);
});

test("bakes the hero pizza", () => {
  assert.equal(heroPizza().celsius, 250);
});
