const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const familystatusSchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const FamilyStatus = mongoose.model("FamilyStatus", familystatusSchema);

module.exports = FamilyStatus;
