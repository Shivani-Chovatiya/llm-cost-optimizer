import { test } from "node:test";
import assert from "node:assert/strict";
import {
  applyCachingAndBatch,
  cachedMonthlyCost,
  monthlyCost,
} from "./cost.mjs";

test("calculates monthly cost", () => {
  assert.equal(monthlyCost(40000, 2000, 300, 2, 8), 256);
});
const price = { input: 2, cachedInput: 0.1, cacheWrite: 2.5, output: 10 };

test("no repeated prefix means no caching change", () => {
  assert.equal(cachedMonthlyCost(40000, 2000, 300, 0, price), 280);
});
test("caching lowers the cost of a repeated prefix", () => {
  const cost = cachedMonthlyCost(40000, 4000, 300, 0.5, price);
  assert.ok(Math.abs(cost - 307.2) < 0.001);
});

test("a prefix under 1,024 tokens is not cached", () => {
  assert.equal(cachedMonthlyCost(40000, 2000, 300, 0.5, price), 280);
});
test("caching and batch savings are not double-counted", () => {
  const result = applyCachingAndBatch(40000, 4000, 300, 0.5, 0.5, {
    ...price,
    batchDiscount: 0.5,
  });
  const close = (a, b) => assert.ok(Math.abs(a - b) < 0.001);

  close(result.current, 440);
  close(result.cachingSaving, 132.8);
  close(result.batchSaving, 76.8); // not 110, which ignores caching
  close(
    result.current - result.cachingSaving - result.batchSaving,
    result.optimised,
  );
});
