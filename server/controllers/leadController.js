const Lead = require("../models/Lead");

const text = (v) => (typeof v === "string" ? v.trim().slice(0, 100) : "");

async function createLead(req, res) {
  const b = req.body || {};
  const email = text(b.email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email" });
  }

  try {
    await Lead.create({
      reportId: text(b.reportId),
      email,
      company: text(b.company),
      role: text(b.role),
      spend: text(b.spend),
    });
    res.status(201).json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Could not save" });
  }
}

module.exports = { createLead };
