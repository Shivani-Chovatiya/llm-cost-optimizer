import { PRICES } from "./prices.mjs";
import { monthlyCost, applyCachingAndBatch } from "./cost.mjs";

const RANK = { small: 1, mid: 2, flagship: 3 };
const REQUIRED = { frontier: 3, good: 2, cheapest: 1 };
// Provisional judgment: these tasks need at least a mid-tier model
const HARD_TASKS = ["code", "agentic"];

export function recommend(line) {
  const current = PRICES.find((p) => p.model === line.model);
  if (!current) throw new Error("Unknown model: " + line.model);

  let minRank = REQUIRED[line.quality];
  if (!minRank) throw new Error("Unknown quality: " + line.quality);
  if (HARD_TASKS.includes(line.task)) minRank = Math.max(minRank, 2);

  const calculate = (p) =>
    applyCachingAndBatch(
      line.requests,
      line.inputTokens,
      line.outputTokens,
      line.repeatedShare,
      line.batchShare,
      p,
    );
  const listCost = (p) =>
    monthlyCost(
      line.requests,
      line.inputTokens,
      line.outputTokens,
      p.input,
      p.output,
    );

  // Keep the current model unless an allowed one is cheaper
  let best = current;
  for (const p of PRICES) {
    if (
      RANK[p.tier] >= minRank &&
      calculate(p).optimised < calculate(best).optimised
    )
      best = p;
  }

  const result = calculate(best);
  return {
    model: best.model,
    current: listCost(current),
    optimised: result.optimised,
    downgradeSaving: listCost(current) - listCost(best),
    cachingSaving: result.cachingSaving,
    batchSaving: result.batchSaving,
  };
}
