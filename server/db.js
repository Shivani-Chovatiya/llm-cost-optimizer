const dns = require("node:dns");
const mongoose = require("mongoose");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

function connectDB(uri) {
  return mongoose.connect(uri);
}

module.exports = connectDB;
