export function monthlyCost(
  requests,
  inputTokens,
  outputTokens,
  inputPrice,
  outputPrice,
) {
  return (
    (requests * (inputTokens * inputPrice + outputTokens * outputPrice)) /
    1_000_000
  );
}
// Assumption: 90% of requests find the repeated prefix in the cache.
// The other 10% pay the cache write price for it.
export function cachedMonthlyCost(
  requests,
  inputTokens,
  outputTokens,
  repeatedShare,
  price,
  hitRate = 0.9,
) {
  const repeated = inputTokens * repeatedShare;
  // if (repeated < 1024) {
  if (repeated < (price.minCacheTokens ?? 1024)) {
    return monthlyCost(
      requests,
      inputTokens,
      outputTokens,
      price.input,
      price.output,
    );
  }
  const fresh = inputTokens - repeated;
  const repeatedPrice =
    hitRate * price.cachedInput + (1 - hitRate) * price.cacheWrite;

  return (
    (requests *
      (repeated * repeatedPrice +
        fresh * price.input +
        outputTokens * price.output)) /
    1_000_000
  );
}

// Order: 1) caching, 2) batch.
// Assumption: batch requests get the same cache hit rate as other requests.
export function applyCachingAndBatch(
  requests,
  inputTokens,
  outputTokens,
  repeatedShare,
  batchShare,
  price,
) {
  const current = monthlyCost(
    requests,
    inputTokens,
    outputTokens,
    price.input,
    price.output,
  );
  const afterCaching = cachedMonthlyCost(
    requests,
    inputTokens,
    outputTokens,
    repeatedShare,
    price,
  );
  const optimised = afterCaching * (1 - batchShare * price.batchDiscount);

  return {
    current,
    optimised,
    cachingSaving: current - afterCaching,
    batchSaving: afterCaching - optimised,
  };
}
