import { test } from "node:test";
import assert from "node:assert/strict";
import { salad } from "../src/index.ts";

test("a salad weighs its leaves", () => {
  assert.deepEqual(salad(["rocket"]), { rocket: 40 });
});
