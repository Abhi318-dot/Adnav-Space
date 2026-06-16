const mongoose = require("mongoose");

const DataSchema = new mongoose.Schema({
  name: String,
  email: String,
  data: Array
});

module.exports = mongoose.model("Data", DataSchema);