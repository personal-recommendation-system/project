const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema({
  title: String,
  genre: String,
  description: String,
});

module.exports = mongoose.model("Content", contentSchema);
