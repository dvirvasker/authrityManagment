const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const professionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    number: { type: String, required: true }, //מספר מקצוע
    frameId: { type: mongoose.Schema.Types.ObjectId, required: true },
    stages: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Stage", // Reference to another Mongoose model (optional)
      },
    ],
  },
  { timestamps: true }
);

const Profession = mongoose.model("Profession", professionSchema);

module.exports = Profession;
