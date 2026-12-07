import { test } from "node:test";
import assert from "node:assert/strict";
import { knead, proof } from "../src/index.ts";

test("kneads at 65% hydration", () => {
  assert.deepEqual(knead(200), { flour: 200, water: 130, rested: false });
});

test("rests dough", () => {
  assert.equal(proof(knead(200)).rested, true);
});
