const crypto = require("node:crypto");
const Report = require("../models/Report");
const readLine = require("../utils/readLine");

async function createReport(req, res) {
  const body = req.body || {};
  const multi = Array.isArray(body.lines);
  const inputs = multi ? body.lines : [body];
  if (inputs.length < 1 || inputs.length > 10) {
    return res.status(400).json({ error: "Send 1 to 10 lines" });
  }

  try {
    const lines = inputs.map((input) => readLine(input));
    if (lines.includes(null))
      return res.status(400).json({ error: "Invalid numbers" });

    const { recommend } = await import("../cost/recommend.mjs");
    const items = lines.map((line) => ({ line, result: recommend(line) }));
    const sum = (key) =>
      items.reduce((total, item) => total + item.result[key], 0);
    const result = multi
      ? { current: sum("current"), optimised: sum("optimised"), items }
      : items[0].result;

    const publicId = crypto.randomUUID();
    await Report.create({ publicId, line: lines[0], result });
    res.status(201).json({ id: publicId });
  } catch (err) {
    res.status(400).json({ error: "Could not save report" });
  }
}

async function getReport(req, res) {
  try {
    const report = await Report.findOne({ publicId: req.params.id }).lean();
    if (!report) return res.status(404).json({ error: "Report not found" });
    res.json({ line: report.line, result: report.result });
  } catch (err) {
    res.status(500).json({ error: "Could not load report" });
  }
}

module.exports = { createReport, getReport };
