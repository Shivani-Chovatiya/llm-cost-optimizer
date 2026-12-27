const MODELS = [
  "gpt-6.3-astra",
  "gpt-6.2-sol",
  "gpt-6-luna",
  "claude-fable-5-2",
  "claude-sonnet-5-6",
  "claude-haiku-5-5",
  "gemini-4-carbon",
  "gemini-4-hydrogen",
  "gemini-3.5-flash-lite",
  "mistral-large-4",
  "mistral-5-flash",
  "mistral-5-nano",
  "deepseek-v4-pro",
  "deepseek-flash",
  "qwen/qwen3.8-27b",
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
];
const TASKS = [
  "chat",
  "classification",
  "summarisation",
  "code",
  "rag",
  "agentic",
];
const QUALITY = ["frontier", "good", "cheapest"];
const NUMBERS = [
  "requests",
  "inputTokens",
  "outputTokens",
  "repeatedShare",
  "batchShare",
];

function parseIntake(raw) {
  const { lines } = JSON.parse(raw);
  if (!Array.isArray(lines) || lines.length < 1 || lines.length > 5)
    throw new Error("Invalid lines");

  for (const l of lines) {
    const ok =
      MODELS.includes(l.model) &&
      TASKS.includes(l.task) &&
      QUALITY.includes(l.quality) &&
      NUMBERS.every((k) => Number.isFinite(l[k]) && l[k] >= 0) &&
      l.repeatedShare <= 1 &&
      l.batchShare <= 1 &&
      Array.isArray(l.inferred);
    if (!ok) throw new Error("Invalid line");
  }
  return lines;
}

module.exports = parseIntake;
