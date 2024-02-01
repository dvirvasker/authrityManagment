const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const yearSchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const Year = mongoose.model("Year", yearSchema);

module.exports = Year;
