import { PRICES } from "./prices.mjs";
import { monthlyCost, applyCachingAndBatch } from "./cost.mjs";

const RANK = { small: 1, mid: 2, flagship: 3 };
const REQUIRED = { frontier: 3, good: 2, cheapest: 1 };
// Provisional judgment: these tasks need at least a mid-tier model
const HARD_TASKS = ["code", "agentic"];
const ROUTED_TASKS = ["chat", "rag", "agentic"];
const EASY_SHARE = 0.3;
const COMMITTED_DISCOUNT = 0.2;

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
  const small = PRICES.find(
    (p) => p.provider === best.provider && p.tier === "small",
  );
  // No routing if the user needs frontier quality or the model is already small
  const canRoute =
    small &&
    ROUTED_TASKS.includes(line.task) &&
    line.quality !== "frontier" &&
    best.tier !== "small";
  const share = canRoute ? EASY_SHARE : 0;
  const mix = (a, b) => (1 - share) * a + share * b;

  const main = calculate(best);
  const easy = small ? calculate(small) : main;
  //  calculate(small);
  const listAfterRouting = mix(listCost(best), listCost(small || best));
  // const listAfterRouting = mix(listCost(best), listCost(small));
  const cachingSaving = mix(main.cachingSaving, easy.cachingSaving);
  const batchSaving = mix(main.batchSaving, easy.batchSaving);
  const optimised = mix(main.optimised, easy.optimised);
  const committedSaving = optimised * COMMITTED_DISCOUNT;
  const options = PRICES.filter((p) => RANK[p.tier] >= minRank)
    .map((p) => ({
      model: p.model,
      tier: p.tier,
      input: p.input,
      output: p.output,
      monthly: calculate(p).optimised,
    }))
    .sort((a, b) => a.monthly - b.monthly)
    .slice(0, 3);
  const reason =
    best.model === current.model
      ? `${current.model} is already the lowest-cost option allowed for your ${line.task} task.`
      : `${best.model} (${best.tier} tier) is the lowest-cost option allowed for your ${line.task} task; test it on your own prompts first.`;
  return {
    model: best.model,
    current: listCost(current),
    options,
    downgradeSaving: listCost(current) - listCost(best),
    routingSaving: listCost(best) - listAfterRouting,
    cachingSaving,
    batchSaving,
    optimised,
    committedSaving,
    withMeterline: optimised - committedSaving,
    reason,
  };

  //   const result = calculate(best);
  //   return {
  //     model: best.model,
  //     current: listCost(current),
  //     optimised: result.optimised,
  //     downgradeSaving: listCost(current) - listCost(best),
  //     cachingSaving: result.cachingSaving,
  //     batchSaving: result.batchSaving,
  //   };
}
