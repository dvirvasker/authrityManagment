const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const pikodKashakSchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const PikodKashak = mongoose.model("PikodKashak", pikodKashakSchema);

module.exports = PikodKashak;
