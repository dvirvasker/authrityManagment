const mongoose = require("mongoose");

const PikodSchema = new mongoose.Schema({
  // _id: { type: String },
  name: { type: String },
  index: { type: Number },
});

module.exports = mongoose.model("Pikod", PikodSchema);
