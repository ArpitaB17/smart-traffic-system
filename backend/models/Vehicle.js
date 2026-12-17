
const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  registrationNumber: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  ownerName: {
    type: String,
    required: true,
    trim: true
  },
  vehicleType: {
    type: String,
    required: true,
    enum: ["Two Wheeler", "Four Wheeler", "Heavy Vehicle", "Other"]
  },
  contactNumber: {
    type: String,
    required: true,
    match: /^[6-9]\d{9}$/
  },
  registrationDate: {
    type: Date,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Vehicle", vehicleSchema);
