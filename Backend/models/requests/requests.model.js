const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const requestSchema = new mongoose.Schema(
  {
    requestID: { type: String, required: true },
    fullNameCreator: { type: String, required: true },
    // fullName: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    rank: { type: String, required: true },
    existingProfessionId: { type: String, required: true },
    existingStageId: { type: String },
    serviceType: { type: String },
    declaration: { type: Boolean, required: true },
    personalnumber: { type: String, required: true },
    personalnumberCreator: { type: String, required: true },
    medicalProfile: { type: String, required: true },
    personalPhoneNumber: { type: String, required: true },
    
    gdodId: { type: String, require: true, default: "" },
    professionId: { type: String, require: true },
    stageId: { type: String, require: true },

    tasks: { type: [String], require: true },

    recommandationFileId: { type: String, default: "" },
    recommandation: { type: String, default: "" },
    signatureName: { type: String, default: "" },
    signatureRank: { type: String, default: "" },
    signatureRole: { type: String, default: "" },
    signaturePersonalnumber: { type: String, default: "" },

    files: { type: [String] },

    standInCritia: { type: String, default: "" },

    requiredTasks: { type: [String] },

    note: { type: String, default: "" },

    appointmentDate: { type: Date },

    doneSafetyTest: { type: String, default: "" },
    donePracticalTest: { type: String, default: "" },
    doneTheoreticTest: { type: String, default: "" },
    isQualified: { type: String, default: "" },

    status: { type: String, default: "" },
    //! status options:
    //? 25 - 20 ממתין להתייחסות בה"ד
    //? 50 - ממתין לזימון
    //? 75 -  נקבע זימון
    //? 85 - ביצע מבחן
    //? 100 - הוסמך
    //? 888 - לא עומד בקריטריונים
    //? 999 - לא הוסמך
  },
  { timestamps: true }
);

const Request = mongoose.model("Request", requestSchema);

module.exports = Request;
