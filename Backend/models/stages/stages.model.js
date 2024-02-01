const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const stageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    tasks: { type: [String], required: true, default: [] },
  },
  { timestamps: true }
);

const Stage = mongoose.model("Stage", stageSchema);

module.exports = Stage;
