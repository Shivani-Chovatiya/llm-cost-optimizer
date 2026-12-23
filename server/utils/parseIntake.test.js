const { test } = require("node:test");
const assert = require("node:assert/strict");
const parseIntake = require("./parseIntake");

const line = {
  model: "gpt-6-luna",
  task: "chat",
  quality: "good",
  requests: 10,
  inputTokens: 100,
  outputTokens: 50,
  repeatedShare: 0,
  batchShare: 0,
  inferred: [],
};

test("accepts valid AI output", () => {
  assert.equal(parseIntake(JSON.stringify({ lines: [line] })).length, 1);
});

test("rejects an unknown model", () => {
  assert.throws(() =>
    parseIntake(JSON.stringify({ lines: [{ ...line, model: "x" }] })),
  );
});
