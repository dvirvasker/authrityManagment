const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const cemeterySchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const Cemetery = mongoose.model("Cemetery", cemeterySchema);

module.exports = Cemetery;
