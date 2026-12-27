const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  {
    reportId: String,
    email: String,
    company: String,
    role: String,
    spend: String,
    interest: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Lead", schema);
