require("dotenv").config();
const express = require("express");
const connectDB = require("./db");
const apiRoutes = require("./routes/api");

const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/trimline";

app.set("trust proxy", 2); // Vercel, then Render
app.use(express.json({ limit: "20kb" }));
app.use("/api", apiRoutes);

connectDB(mongoUri)
  .then(() =>
    app.listen(port, () => console.log("API on http://localhost:" + port)),
  )
  .catch((err) => {
    console.error("Mongo failed", err.message);
    process.exit(1);
  });
// const dotenv = require("dotenv");
// const express = require("express");
// const mongoose = require("mongoose");
// const crypto = require("node:crypto");
// const dns = require("node:dns");
// const connectDB = require("./db");
// dns.setServers(["8.8.8.8", "1.1.1.1"]);

// dotenv.config();

// const app = express();
// const port = process.env.PORT || 5000;
// const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/trimline";

// app.use(express.json());

// app.get("/api/health", function (_req, res) {
//   res.json({
//     ok: true,
//     db: mongoose.connection.readyState === 1 ? "up" : "down",
//   });
// });
// app.use(express.json({ limit: "20kb" }));
// const rateLimit = require("express-rate-limit");

// app.set("trust proxy", 2); // Vercel, then Render
// app.use(
//   ["/api/reports", "/api/leads"],
//   rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: true }),
// );

// app.post("/api/recommend", async function (req, res) {
//   const line = req.body || {};
//   const counts = [line.requests, line.inputTokens, line.outputTokens];
//   const shares = [line.repeatedShare, line.batchShare];
//   const valid =
//     counts.every((n) => Number.isFinite(n) && n >= 0) &&
//     shares.every((n) => Number.isFinite(n) && n >= 0 && n <= 1);

//   if (!valid) return res.status(400).json({ error: "Invalid numbers" });

//   try {
//     const { recommend } = await import("./cost/recommend.mjs");
//     res.json(recommend(line));
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// const Report = mongoose.model(
//   "Report",
//   new mongoose.Schema(
//     { publicId: { type: String, unique: true }, line: Object, result: Object },
//     { timestamps: true },
//   ),
// );

// app.post("/api/reports", async function (req, res) {
//   const b = req.body || {};
//   const line = {
//     model: b.model,
//     task: b.task,
//     quality: b.quality,
//     requests: b.requests,
//     inputTokens: b.inputTokens,
//     outputTokens: b.outputTokens,
//     repeatedShare: b.repeatedShare,
//     batchShare: b.batchShare,
//   };
//   const counts = [line.requests, line.inputTokens, line.outputTokens];
//   const shares = [line.repeatedShare, line.batchShare];
//   if (
//     !counts.every((n) => Number.isFinite(n) && n >= 0) ||
//     !shares.every((n) => Number.isFinite(n) && n >= 0 && n <= 1)
//   ) {
//     return res.status(400).json({ error: "Invalid numbers" });
//   }

//   try {
//     const { recommend } = await import("./cost/recommend.mjs");
//     const publicId = crypto.randomUUID();
//     await Report.create({ publicId, line, result: recommend(line) });
//     res.status(201).json({ id: publicId });
//   } catch (err) {
//     res.status(400).json({ error: "Could not save report" });
//   }
// });

// app.get("/api/reports/:id", async function (req, res) {
//   try {
//     const report = await Report.findOne({ publicId: req.params.id }).lean();
//     if (!report) return res.status(404).json({ error: "Report not found" });
//     res.json({ line: report.line, result: report.result });
//   } catch (err) {
//     res.status(500).json({ error: "Could not load report" });
//   }
// });

// const Lead = mongoose.model(
//   "Lead",
//   new mongoose.Schema(
//     {
//       reportId: String,
//       email: String,
//       company: String,
//       role: String,
//       spend: String,
//     },
//     { timestamps: true },
//   ),
// );

// app.post("/api/leads", async function (req, res) {
//   const b = req.body || {};
//   const text = (v) => (typeof v === "string" ? v.trim().slice(0, 100) : "");
//   const email = text(b.email);
//   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//     return res.status(400).json({ error: "Invalid email" });
//   }
//   try {
//     await Lead.create({
//       reportId: text(b.reportId),
//       email,
//       company: text(b.company),
//       role: text(b.role),
//       spend: text(b.spend),
//     });
//     res.status(201).json({ ok: true });
//   } catch (err) {
//     res.status(500).json({ error: "Could not save" });
//   }
// });

// connectDB(mongoUri)
//   .then(function () {
//     app.listen(port, function () {
//       console.log("API on http://localhost:" + port);
//     });
//   })
//   .catch(function (err) {
//     console.error("Mongo failed", err.message);
//     process.exit(1);
//   });
