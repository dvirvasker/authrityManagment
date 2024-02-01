const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const reportSchema = new mongoose.Schema(
  {
    personalnumber: { type: String, required: true },
    //enviorment - חרבות ברזל
    enviorment: { type: String, default: "1" },
    urgent: { type: Boolean, require: true, default: false },

    namecontact: { type: String, require: true },
    numbercontact: { type: String, require: true },

    msd: { type: String, require: true },

    body_requires: { type: String, require: true },
    unit_requires: { type: String, require: true },

    classReport: { type: String, require: true },
    number_class: { type: Number, require: true, default: 1 },

    source_holi: { type: String, require: true },
    /* //? source_holi options:
        ? 1 -אגד טנא ארצי
        ? 2 - חטל
        ? 3 - רפט
        ? 4 -משא
        ? 5- תעשייה
    */

    what_happend: { type: String, require: true },
    type_happend: { type: Boolean, require: true, default: false },
    personal_protection: { type: Boolean, require: true, default: false },

    amlah: { type: String, require: true },
    merhav_amlah: { type: String, require: true },

    zadik: { type: String },

    mikom: { type: String, require: true },

    date_need: { type: Date, require: true },

    mail: { type: Array, require: true },

    alm: { type: Boolean },
    pikod: { type: Boolean },
    road: { type: Boolean },

    status: { type: Number },
    /* //? status options:
        ? 15 - חדש
        ? 25 - ממתין לאישור מכלול טנא
        ? 50 - אושר
        ? 75 - בתהליך
        ? 100 - הסתיים
        ? 888 - נדחה
        ? 999 - נדחה - לצורך תיקון
    */

    kshirot_tne: { type: Number, default: 0 },
    pirot_kshirot_tne: { type: String, default: null },
    date_kshirot_tne: { type: Date, default: null },

    matcal_tne: { type: Number, default: 0 },
    pirot_matcal_tne: { type: String, default: null },
    date_matcal_tne: { type: Date, default: null },

    //! MYIDF
    date_sechauled: { type: Date, default: null },
    date_arrival: { type: Date, default: null },
    date_start: { type: Date, default: null },
    date_end: { type: Date, default: null },
    date_return: { type: Date, default: null },
    //REVIEW -  - type was changed from String to Array
    holi_group: { type: Array, default: [] },
    note: { type: String, default: null },

    responsible_fram: { type: String, default: null },
  },
  { timestamps: true }
);

const Report = mongoose.model("Report", reportSchema);

module.exports = Report;
