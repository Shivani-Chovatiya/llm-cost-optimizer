const mongoose = require("mongoose");

const schema = new mongoose.Schema(
  { publicId: { type: String, unique: true }, line: Object, result: Object },
  { timestamps: true },
);

module.exports = mongoose.model("Report", schema);
