const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const existingProfessionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    number: { type: String, required: true }, //מספר מקצוע
  },
  { timestamps: true }
);

const ExistingProfession = mongoose.model("ExistingProfession", existingProfessionSchema);

module.exports = ExistingProfession;
