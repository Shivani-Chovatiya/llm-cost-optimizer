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

const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 0.001);

test("recommends a cheaper model that meets the quality need", () => {
  const result = recommend(line);
  assert.equal(result.model, "gemini-4-hydrogen");
  close(result.downgradeSaving, 1430);
});

test("picks the cheapest flagship when frontier quality is required", () => {
  const result = recommend({ ...line, quality: "frontier" });
  assert.equal(result.model, "gemini-4-carbon");
  close(result.downgradeSaving, 880);
});

test("routing savings add up without double-counting", () => {
  const r = recommend({ ...line, repeatedShare: 0.5, batchShare: 0.5 });
  const total =
    r.downgradeSaving + r.routingSaving + r.cachingSaving + r.batchSaving;

  close(r.routingSaving, 125.4);
  close(r.current - total, r.optimised);
});

test("Meterline discount applies after the other levers", () => {
  const r = recommend({ ...line, repeatedShare: 0.5, batchShare: 0.5 });
  close(r.withMeterline, r.optimised * 0.8);
});
