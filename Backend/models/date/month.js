const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const monthSchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const Month = mongoose.model("Month", monthSchema);

module.exports = Month;
