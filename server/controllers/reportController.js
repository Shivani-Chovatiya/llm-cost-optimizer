const crypto = require("node:crypto");
const Report = require("../models/Report");
const readLine = require("../utils/readLine");

async function createReport(req, res) {
  const line = readLine(req.body);
  if (!line) return res.status(400).json({ error: "Invalid numbers" });

  try {
    const { recommend } = await import("../cost/recommend.mjs");
    const publicId = crypto.randomUUID();
    await Report.create({ publicId, line, result: recommend(line) });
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
