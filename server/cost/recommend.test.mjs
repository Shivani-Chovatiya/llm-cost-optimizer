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
