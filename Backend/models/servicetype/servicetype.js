const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const servicetypeSchema = new mongoose.Schema(
  {
    name: { type: String},
  },
);

const ServiceType = mongoose.model("ServiceType", servicetypeSchema);

module.exports = ServiceType;
