import { test } from "node:test";
import assert from "node:assert/strict";
import { monthlyCost } from "./cost.mjs";

test("calculates monthly cost", () => {
  assert.equal(monthlyCost(40000, 2000, 300, 2, 8), 256);
});
