const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const CanEditSystemSchema = new mongoose.Schema(
  {
    _id: { type: String, default: "CanEditSystem" },
    canAddRequest: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const CanEditSystem = mongoose.model("CanEditSystem", CanEditSystemSchema);

module.exports = CanEditSystem;
