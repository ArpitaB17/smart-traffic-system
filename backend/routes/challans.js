const router = require("express").Router();
const mongoose = require("mongoose");
const Vehicle = require("../models/Vehicle");
const Challan = require("../models/Challan");
const Payment = require("../models/Payment");
const { protect, adminOnly } = require("../middleware/auth");

const fines = { "No Helmet": 500, "Signal Jump": 1000, "Overspeeding": 2000, "No Parking": 500, "No Driving License": 5000 };
const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
router.use(protect);

router.get("/", asyncHandler(async (req, res) => {
  const { status, startDate, endDate } = req.query;
  const filter = {};
  if (status && ["Paid", "Pending"].includes(status)) filter.paymentStatus = status;
  if (startDate || endDate) {
    filter.violationDate = {};
    if (startDate && !Number.isNaN(Date.parse(startDate))) filter.violationDate.$gte = new Date(startDate);
    if (endDate && !Number.isNaN(Date.parse(endDate))) { const d = new Date(endDate); d.setHours(23,59,59,999); filter.violationDate.$lte = d; }
  }
  res.json(await Challan.find(filter).populate("vehicle").populate("officer", "name").sort({ createdAt: -1 }));
}));
router.post("/", asyncHandler(async (req, res) => {
  const { vehicleNumber, violationType, violationDate, location } = req.body;
  if (!vehicleNumber || !fines[violationType] || !violationDate || !location?.trim())
    return res.status(400).json({ message: "Enter valid vehicle, violation, date and location" });
  const date = new Date(violationDate);
  if (Number.isNaN(date.getTime()) || date > new Date()) return res.status(400).json({ message: "Violation date must be valid and cannot be in the future" });
  const vehicle = await Vehicle.findOne({ registrationNumber: vehicleNumber.toUpperCase().trim() });
  if (!vehicle) return res.status(404).json({ message: "Vehicle is not registered" });
  const challan = await Challan.create({
    challanId: `CH-${Date.now()}-${Math.floor(Math.random()*1000)}`,
    vehicle: vehicle._id, violationType, violationDate: date, location: location.trim(),
    fineAmount: fines[violationType], officer: req.user._id
  });
  res.status(201).json(challan);
}));
router.put("/:id/pay", asyncHandler(async (req, res) => {
  const session = await mongoose.startSession();
  let output;
  try {
    await session.withTransaction(async () => {
      const challan = await Challan.findById(req.params.id).session(session);
      if (!challan) { const e = new Error("Challan not found"); e.status = 404; throw e; }
      if (challan.paymentStatus === "Paid") { const e = new Error("Challan already paid"); e.status = 409; throw e; }
      const payment = await Payment.create([{
        challan: challan._id, amount: challan.fineAmount,
        paymentMethod: ["Cash","UPI","Card","Other"].includes(req.body.paymentMethod) ? req.body.paymentMethod : "Cash",
        transactionId: req.body.transactionId, recordedBy: req.user._id
      }], { session });
      challan.paymentStatus = "Paid";
      await challan.save({ session });
      output = { challan, payment: payment[0] };
    });
  } finally { await session.endSession(); }
  res.json(output);
}));
router.put("/:id/reverse-payment", adminOnly, asyncHandler(async (req, res) => {
  if (!req.body.reason?.trim()) return res.status(400).json({ message: "Reversal reason is required" });
  const session = await mongoose.startSession();
  let challan;
  try {
    await session.withTransaction(async () => {
      challan = await Challan.findById(req.params.id).session(session);
      if (!challan) { const e = new Error("Challan not found"); e.status = 404; throw e; }
      if (challan.paymentStatus !== "Paid") { const e = new Error("Challan is not paid"); e.status = 409; throw e; }
      const payment = await Payment.findOne({ challan: challan._id, reversedAt: null }).sort({ createdAt: -1 }).session(session);
      if (payment) { payment.reversedAt = new Date(); payment.reversedBy = req.user._id; payment.reversalReason = req.body.reason; await payment.save({ session }); }
      challan.paymentStatus = "Pending";
      await challan.save({ session });
    });
  } finally { await session.endSession(); }
  res.json(challan);
}));
module.exports = router;
