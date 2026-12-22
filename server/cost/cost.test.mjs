import { test } from "node:test";
import assert from "node:assert/strict";
import { cachedMonthlyCost, monthlyCost } from "./cost.mjs";

test("calculates monthly cost", () => {
  assert.equal(monthlyCost(40000, 2000, 300, 2, 8), 256);
});
const price = { input: 2, cachedInput: 0.1, cacheWrite: 2.5, output: 10 };

test("caching lowers the cost of a repeated prefix", () => {
  const cost = cachedMonthlyCost(40000, 2000, 300, 0.5, price);
  assert.ok(Math.abs(cost - 213.6) < 0.001);
});

test("no repeated prefix means no caching change", () => {
  assert.equal(cachedMonthlyCost(40000, 2000, 300, 0, price), 280);
});
