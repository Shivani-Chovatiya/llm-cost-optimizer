const Lead = require("../models/Lead");
const Report = require("../models/Report");
const sendReportEmail = require("../utils/sendReportEmail");

const text = (v) => (typeof v === "string" ? v.trim().slice(0, 100) : "");

async function createLead(req, res) {
  const b = req.body || {};
  const email = text(b.email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email" });
  }
  const reportId = text(b.reportId);

  try {
    await Lead.create({
      reportId,
      email,
      company: text(b.company),
      role: text(b.role),
      spend: text(b.spend),
      interest: text(b.interest),
    });

    // Only email links to reports that exist. A failed email keeps the lead.
    try {
      if (await Report.exists({ publicId: reportId })) {
        await sendReportEmail(email, reportId);
      }
    } catch (err) {
      console.error("Email failed:", err.message);
    }

    res.status(201).json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Could not save" });
  }
}

module.exports = { createLead };
