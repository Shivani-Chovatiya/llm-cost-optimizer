// Returns a clean workload line, or null if a number is invalid
function readLine(b = {}) {
  const line = {
    model: b.model,
    task: b.task,
    quality: b.quality,
    requests: b.requests,
    inputTokens: b.inputTokens,
    outputTokens: b.outputTokens,
    repeatedShare: b.repeatedShare,
    batchShare: b.batchShare,
  };
  const isCount = (n) => Number.isFinite(n) && n >= 0;
  const counts = [line.requests, line.inputTokens, line.outputTokens];
  const shares = [line.repeatedShare, line.batchShare];

  return counts.every(isCount) && shares.every((n) => isCount(n) && n <= 1)
    ? line
    : null;
}

module.exports = readLine;
