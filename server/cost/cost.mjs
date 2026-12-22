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
