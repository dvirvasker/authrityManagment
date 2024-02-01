const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const minoritySchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const Minority = mongoose.model("Minority", minoritySchema);

module.exports = Minority;
