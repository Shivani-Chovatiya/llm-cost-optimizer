const readLine = require("../utils/readLine");

async function recommendLine(req, res) {
  const line = readLine(req.body);
  if (!line) return res.status(400).json({ error: "Invalid numbers" });

  try {
    const { recommend } = await import("../cost/recommend.mjs");
    res.json(recommend(line));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = { recommendLine };
