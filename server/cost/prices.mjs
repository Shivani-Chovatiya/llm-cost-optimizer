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
const GOOGLE = {
  provider: "Google",
  batchDiscount: 0.5,
  minCacheTokens: 4096,
  sourceUrl: "https://aistudio.google.com/docs/pricing",
  checkedOn: "2026-12-23",
};

// Batch is 0 until verified. minCacheTokens is an unverified, cautious placeholder.
const MISTRAL = {
  provider: "Mistral",
  batchDiscount: 0,
  minCacheTokens: 4096,
  sourceUrl: "PASTE_PRICING_PAGE_URL",
  checkedOn: "2026-12-23",
};

// Peak prices (cautious; off-peak is half). No batch discount is listed.
// Implicit minimum is unverified, so 4096 is a cautious placeholder.
const DEEPSEEK = {
  provider: "DeepSeek",
  batchDiscount: 0,
  minCacheTokens: 4096,
  sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing",
  checkedOn: "2026-12-23",
};
// Batch is 0 until verified. minCacheTokens is an unverified placeholder.
const GROQ = {
  provider: "Groq",
  batchDiscount: 0,
  minCacheTokens: 4096,
  sourceUrl: "https://console.groq.com/docs/models",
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
  {
    ...GOOGLE,
    model: "gemini-4-carbon",
    tier: "flagship",
    input: 4,
    cachedInput: 0.2,
    cacheWrite: 4,
    output: 20,
  },
  {
    ...GOOGLE,
    model: "gemini-4-hydrogen",
    tier: "mid",
    input: 1.5,
    cachedInput: 0.075,
    cacheWrite: 1.5,
    output: 7.5,
  },
  {
    ...GOOGLE,
    model: "gemini-3.5-flash-lite",
    tier: "small",
    input: 0.3,
    cachedInput: 0.03,
    cacheWrite: 0.3,
    output: 2.5,
  },

  {
    ...MISTRAL,
    model: "mistral-large-4",
    tier: "flagship",
    input: 0.7,
    cachedInput: 0.07,
    cacheWrite: 0.7,
    output: 2.1,
  },
  {
    ...MISTRAL,
    model: "mistral-5-flash",
    tier: "mid",
    input: 0.21,
    cachedInput: 0.025,
    cacheWrite: 0.21,
    output: 0.6,
  },
  {
    ...MISTRAL,
    model: "mistral-5-nano",
    tier: "small",
    input: 0.105,
    cachedInput: 0.0125,
    cacheWrite: 0.105,
    output: 0.3,
  },
  {
    ...DEEPSEEK,
    model: "deepseek-v4-pro",
    tier: "flagship",
    input: 1.32,
    cachedInput: 0.044,
    cacheWrite: 1.32,
    output: 3.96,
  },
  {
    ...DEEPSEEK,
    model: "deepseek-flash",
    tier: "small",
    input: 0.3,
    cachedInput: 0.006,
    cacheWrite: 0.3,
    output: 1.2,
  },
  {
    ...GROQ,
    model: "qwen/qwen3.8-27b",
    tier: "flagship",
    input: 0.8,
    cachedInput: 0.8,
    cacheWrite: 0.8,
    output: 4,
  },
  {
    ...GROQ,
    model: "openai/gpt-oss-120b",
    tier: "mid",
    input: 0.33,
    cachedInput: 0.17,
    cacheWrite: 0.33,
    output: 0.71,
  },
  {
    ...GROQ,
    model: "openai/gpt-oss-20b",
    tier: "small",
    input: 0.17,
    cachedInput: 0.09,
    cacheWrite: 0.17,
    output: 0.36,
  },
];
