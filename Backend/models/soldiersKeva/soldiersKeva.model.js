const mongoose = require("mongoose");

const soldiersKevaSchema = new mongoose.Schema(
  {
    personalnumber: { type: String, unique: true, required: true },

    rank: { type: String },

    firstName: { type: String },
    lastName: { type: String },

    phoneNumber: { type: String },

    pikod: { type: String },
    // ogda: { type: String },
    // hativa: { type: String },
    // gdod: { type: String },
    unit: { type: String ,  default: ""},
    pikod_kashak: { type: String ,  default: ""},

    // shar: { type: String }, //???????????????
  },
  { timestamps: true }
);

module.exports = mongoose.model("soldiersKeva", soldiersKevaSchema);
