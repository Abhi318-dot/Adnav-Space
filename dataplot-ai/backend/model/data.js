const mongoose = require("mongoose");

const dataSchema = new mongoose.Schema({
  numbers: [Number],
  sum: Number,
  mean: Number
});

module.exports = mongoose.model("Data", dataSchema);