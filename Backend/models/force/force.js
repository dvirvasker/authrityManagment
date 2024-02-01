const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const forceSchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const Force = mongoose.model("Force", forceSchema);

module.exports = Force;
