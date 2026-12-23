const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Usage",
  new mongoose.Schema({ _id: String, count: Number }),
);
