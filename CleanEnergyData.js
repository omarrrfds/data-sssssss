const mongoose = require("mongoose");

const CleanEnergySchema = new mongoose.Schema({
  year: {
    type: Number,
    required: true,
    unique: true
  },
  percentage: {
    type: Number,
    required: true
  },
  method: {
    type: String,
    required: true
  },
  impact: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  }
}, { strict: true });

module.exports = mongoose.model("CleanEnergyData", CleanEnergySchema);
