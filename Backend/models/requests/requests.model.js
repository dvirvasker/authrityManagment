const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const requestSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    personalnumber: { type: String, required: true },
    medicalProfile: { type: String, required: true },

    gdodId: { type: String, require: true, default: "" },
    professionId: { type: mongoose.Schema.Types.ObjectId, require: true },
    stageId: { type: mongoose.Schema.Types.ObjectId, require: true },

    tasks: { type: [String], require: true },

    recommandationFileId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SingleFile",
      default: null,
    },
    recommandation: { type: String, default: "" },
    signatureName: { type: String, default: "" },
    signatureRank: { type: String, default: "" },
    signaturePersonalnumber: { type: String, default: "" },

    files: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "MultipleFile", // Reference to another Mongoose model (optional)
      },
    ],

    standInCritia: { type: Boolean, default: false },

    requiredTasks: { type: [String] },

    note: { type: String, default: "" },

    appointmentDate: { type: Date },

    donePracticalTest: { type: String, default: "" },
    doneTheoreticTest: { type: String, default: "" },

    status: { type: String, default: "" },
    //! status options:
    //? 25 - 20 ממתין להתייחסות בה"ד
    //? 50 - ממתין לזימון
    //? 75 - ביצע מבחן
    //? 100 - הוסמך
    //? 888 - לא עומד בקריטריונים
    //? 999 - לא הוסמך
  },
  { timestamps: true }
);

const Request = mongoose.model("Request", requestSchema);

module.exports = Request;
