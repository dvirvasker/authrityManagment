const mongoose = require("mongoose");

const sourceHoliClassType = new mongoose.Schema({
  name: { type: String },
  source_holi: { type: String },
  /* //? source_holi options:
      ? 1 -אגד טנא ארצי
      ? 2 - חטל
      ? 3 - רפט
      ? 4 -משא
      ? 5- תעשייה
  */
});

module.exports = mongoose.model("SourceHoliClassType", sourceHoliClassType);
