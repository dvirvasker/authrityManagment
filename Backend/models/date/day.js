const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const daySchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const Day = mongoose.model("Day", daySchema);

module.exports = Day;
