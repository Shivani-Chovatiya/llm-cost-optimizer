// USD per 1M tokens, Standard tier, short context. cacheWrite = 30-minute write.
const SOURCE = "https://developers.openai.com/api/docs/pricing";
const CHECKED = "2026-12-22";

export const PRICES = [
  {
    provider: "OpenAI",
    model: "gpt-6.3-astra",
    tier: "flagship",
    input: 8,
    cachedInput: 0.4,
    cacheWrite: 10,
    output: 40,
    batchDiscount: 0.5,
    sourceUrl: SOURCE,
    checkedOn: CHECKED,
  },
  {
    provider: "OpenAI",
    model: "gpt-6.2-sol",
    tier: "mid",
    input: 2,
    cachedInput: 0.1,
    cacheWrite: 2.5,
    output: 10,
    batchDiscount: 0.5,
    sourceUrl: SOURCE,
    checkedOn: CHECKED,
  },
  {
    provider: "OpenAI",
    model: "gpt-6-luna",
    tier: "small",
    input: 0.1,
    cachedInput: 0.01,
    cacheWrite: 0.125,
    output: 0.5,
    batchDiscount: 0.5,
    sourceUrl: SOURCE,
    checkedOn: CHECKED,
  },
];
