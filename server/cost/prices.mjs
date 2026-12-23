// USD per 1M tokens, standard rates.
const OPENAI = {
  provider: "OpenAI",
  batchDiscount: 0.5,
  sourceUrl: "https://developers.openai.com/api/docs/pricing",
  checkedOn: "2026-12-22",
};

// cacheWrite = 5-minute write. Cache minimum source:
// https://platform.claude.com/docs/en/build-with-claude/prompt-caching
const ANTHROPIC = {
  provider: "Anthropic",
  batchDiscount: 0.5,
  minCacheTokens: 512,
  sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
  checkedOn: "2026-12-23",
};

export const PRICES = [
  // OpenAI: short-context prices, 30-minute cache write
  {
    ...OPENAI,
    model: "gpt-6.3-astra",
    tier: "flagship",
    input: 8,
    cachedInput: 0.4,
    cacheWrite: 10,
    output: 40,
  },
  {
    ...OPENAI,
    model: "gpt-6.2-sol",
    tier: "mid",
    input: 2,
    cachedInput: 0.1,
    cacheWrite: 2.5,
    output: 10,
  },
  {
    ...OPENAI,
    model: "gpt-6-luna",
    tier: "small",
    input: 0.1,
    cachedInput: 0.01,
    cacheWrite: 0.125,
    output: 0.5,
  },

  // Anthropic: Haiku price is for prompts up to 100,000 tokens
  {
    ...ANTHROPIC,
    model: "claude-fable-5-2",
    tier: "flagship",
    input: 8,
    cachedInput: 0.2,
    cacheWrite: 10,
    output: 40,
  },
  {
    ...ANTHROPIC,
    model: "claude-sonnet-5-6",
    tier: "mid",
    input: 2,
    cachedInput: 0.1,
    cacheWrite: 2.5,
    output: 10,
  },
  {
    ...ANTHROPIC,
    model: "claude-haiku-5-5",
    tier: "small",
    input: 0.1,
    cachedInput: 0.01,
    cacheWrite: 0.125,
    output: 0.5,
  },
];
