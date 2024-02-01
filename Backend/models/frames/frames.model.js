const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const frameSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
  },
  { timestamps: true }
);

const Frame = mongoose.model("Frame", frameSchema);

module.exports = Frame;
