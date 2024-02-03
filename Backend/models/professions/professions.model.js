const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const professionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    number: { type: String, required: true }, //מספר מקצוע
    frameId: { type: String, required: true },
    stages: { type: [String] },
  },
  { timestamps: true }
);

const Profession = mongoose.model("Profession", professionSchema);

module.exports = Profession;
