const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const professionSchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const Profession = mongoose.model("Profession", professionSchema);

module.exports = Profession;
