const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const mainfallSchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const MainFall = mongoose.model("MainFall", mainfallSchema);

module.exports = MainFall;
