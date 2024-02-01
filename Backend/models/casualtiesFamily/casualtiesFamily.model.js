const mongoose = require("mongoose");

const casualtiesFamilySchema = new mongoose.Schema(
  {
    // idNumber: { type: String, unique: true, required: true, default: "" },
    idNumber: { type: String, required: true, default: "" },
    soldiersKeva: { type: String, default: "" },
    casualties: { type: String, default: "" },
    // casualtiesPersonalnumber: { type: String, default: "" },

    relationship: { type: String, required: true, default: "" },

    firstName: { type: String, default: "" },
    lastName: { type: String, default: "" },

    address: { type: String, default: "" },
    city: { type: String, default: "" },

    phoneNumber: { type: String, default: "" },
    phoneNumber2: { type: String, default: "" },

    letterReciver: { type: Boolean },
    giftReciver: { type: Boolean},
    visitWanted: { type: Boolean },
    dead: { type: Boolean },

    note: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("casualtiesFamily", casualtiesFamilySchema);
