const mongoose = require("mongoose");
const challanSchema = new mongoose.Schema({
  challanId: { type: String, required: true, unique: true },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
  violationType: { type: String, required: true },
  violationDate: { type: Date, required: true },
  location: { type: String, required: true, trim: true },
  fineAmount: { type: Number, required: true, min: 1 },
  officer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  paymentStatus: { type: String, enum: ["Pending", "Paid"], default: "Pending" }
}, { timestamps: true });
module.exports = mongoose.model("Challan", challanSchema);
