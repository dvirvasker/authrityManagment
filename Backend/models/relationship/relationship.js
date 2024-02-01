const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const relationshipSchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const Relationship = mongoose.model("Relationship", relationshipSchema);

module.exports = Relationship;
