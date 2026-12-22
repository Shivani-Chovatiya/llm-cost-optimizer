import { test } from "node:test";
import assert from "node:assert/strict";
import { recommend } from "./recommend.mjs";

const line = {
  model: "gpt-6.3-astra",
  requests: 40000,
  inputTokens: 4000,
  outputTokens: 300,
  repeatedShare: 0,
  batchShare: 0,
  task: "chat",
  quality: "good",
};

test("recommends a cheaper model that meets the quality need", () => {
  const result = recommend(line);
  assert.equal(result.model, "gpt-6.2-sol");
  assert.ok(Math.abs(result.downgradeSaving - 1320) < 0.001);
});

test("keeps the flagship when frontier quality is required", () => {
  const result = recommend({ ...line, quality: "frontier" });
  assert.equal(result.model, "gpt-6.3-astra");
  assert.equal(result.downgradeSaving, 0);
});
test("routing savings add up without double-counting", () => {
  const r = recommend({ ...line, repeatedShare: 0.5, batchShare: 0.5 });
  const total =
    r.downgradeSaving + r.routingSaving + r.cachingSaving + r.batchSaving;

  assert.ok(Math.abs(r.routingSaving - 125.4) < 0.001);
  assert.ok(Math.abs(r.current - total - r.optimised) < 0.001);
});
test("Meterline discount applies after the other levers", () => {
  const r = recommend({ ...line, repeatedShare: 0.5, batchShare: 0.5 });
  assert.ok(Math.abs(r.withMeterline - r.optimised * 0.8) < 0.001);
});
