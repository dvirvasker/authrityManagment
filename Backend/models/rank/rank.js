const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const rankSchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const Rank = mongoose.model("Rank", rankSchema);

module.exports = Rank;
