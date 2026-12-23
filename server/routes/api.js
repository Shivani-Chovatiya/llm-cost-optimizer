const express = require("express");
const mongoose = require("mongoose");
const { rateLimit } = require("express-rate-limit");
const { recommendLine } = require("../controllers/recommendController");
const { createReport, getReport } = require("../controllers/reportController");
const { createLead } = require("../controllers/leadController");

const router = express.Router();
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
});

router.get("/health", (_req, res) => {
  res.json({
    ok: true,
    db: mongoose.connection.readyState === 1 ? "up" : "down",
  });
});
router.post("/recommend", recommendLine);
router.post("/reports", limiter, createReport);
router.get("/reports/:id", getReport);
router.post("/leads", limiter, createLead);
const { intake } = require("../controllers/intakeController");
router.post("/intake", limiter, intake);

module.exports = router;
