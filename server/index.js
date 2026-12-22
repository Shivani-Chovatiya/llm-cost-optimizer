const dotenv = require("dotenv");
const express = require("express");
const mongoose = require("mongoose");
const dns = require("node:dns");
const connectDB = require("./db");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/trimline";

app.use(express.json());

app.get("/api/health", function (_req, res) {
  res.json({
    ok: true,
    db: mongoose.connection.readyState === 1 ? "up" : "down",
  });
});

connectDB(mongoUri)
  .then(function () {
    app.listen(port, function () {
      console.log("API on http://localhost:" + port);
    });
  })
  .catch(function (err) {
    console.error("Mongo failed", err.message);
    process.exit(1);
  });
