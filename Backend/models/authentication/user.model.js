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
? 3 – מנחה פיתוח המקצועיות
? 4 – קצין כ"א
 
     */

    approved: { type: Boolean, default: false },
    frame: { type: mongoose.Schema.Types.ObjectId, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
