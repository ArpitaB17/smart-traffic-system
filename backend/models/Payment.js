const mongoose = require("mongoose");
const paymentSchema = new mongoose.Schema({
  challan: { type: mongoose.Schema.Types.ObjectId, ref: "Challan", required: true },
  amount: { type: Number, required: true },
  paymentDate: { type: Date, default: Date.now },
  paymentMethod: { type: String, enum: ["Cash", "UPI", "Card", "Other"], default: "Cash" },
  transactionId: String,
  recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  reversedAt: Date,
  reversedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  reversalReason: String
}, { timestamps: true });
module.exports = mongoose.model("Payment", paymentSchema);
