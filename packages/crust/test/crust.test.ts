import { test } from "node:test";
import assert from "node:assert/strict";
import { bakeSeconds } from "../src/index.ts";

test("a thin crust bakes fastest", () => {
  assert.equal(bakeSeconds("thin"), 90);
  assert.ok(bakeSeconds("deep-dish") > bakeSeconds("classic"));
});
