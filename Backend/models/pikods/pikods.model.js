const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const PikodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
  },
  { timestamps: true }
);

const Pikod = mongoose.model("Pikod", PikodSchema);

module.exports = Pikod;
