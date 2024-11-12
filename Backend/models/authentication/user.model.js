const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    personalnumber: { type: String, trim: true, unique: true, required: true },

    firstName: { type: String, trim: true, required: true, maxlength: 32 },
    lastName: { type: String, trim: true, required: true },

    password: { type: String, required: true },
    // adminType: { type: String, default: "0" },
    admin: { type: String, default: "0" },
    /*
    ? 0 – קה"ד
    ? 1 – מפקד מסגרת
    ? 2 – מנחה הכשרות חילי
    ? 3 – רמ"ד פיתוח המקצועיות
    ? 4 – נציג יחידה
    ? 5 – משתמש פיקוד
    ? 6 – מנהל מערכת
     */

    approved: { type: Boolean, default: false },
    // not null if admin is 2
    frame: { type: String, default: null },
    // not null if admin is 5
    pikod: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
