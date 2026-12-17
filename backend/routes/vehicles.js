const router = require("express").Router();
const { body } = require("express-validator");
const Vehicle = require("../models/Vehicle");
const Challan = require("../models/Challan");
const { protect } = require("../middleware/auth");
const validate = require("../middleware/validate");
const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.use(protect);

const rules = [
  body("registrationNumber")
    .trim()
    .notEmpty()
    .withMessage("Registration number required"),

  body("ownerName")
    .trim()
    .notEmpty()
    .withMessage("Owner name required"),

  body("vehicleType")
    .isIn(["Two Wheeler", "Four Wheeler", "Heavy Vehicle", "Other"])
    .withMessage("Invalid vehicle type"),

  body("contactNumber")
    .matches(/^[6-9]\d{9}$/)
    .withMessage("Enter a valid 10-digit mobile number"),

  body("registrationDate")
    .isISO8601()
    .withMessage("Invalid registration date")
];

router.get("/", asyncHandler(async (req, res) => {
  const q = String(req.query.search || "").trim().toUpperCase();
  const filter = q ? { $or: [{ registrationNumber: { $regex: q, $options: "i" } }, { ownerName: { $regex: q, $options: "i" } }] } : {};
  res.json(await Vehicle.find(filter).sort({ createdAt: -1 }));
}));
router.post("/", rules, validate, asyncHandler(async (req, res) => {
  const data = { ...req.body, registrationNumber: req.body.registrationNumber.toUpperCase() };
  const vehicle = await Vehicle.create(data);
  res.status(201).json(vehicle);
}));
router.put("/:id", rules, validate, asyncHandler(async (req, res) => {
  const data = { ...req.body, registrationNumber: req.body.registrationNumber.toUpperCase() };
  const vehicle = await Vehicle.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
  if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
  res.json(vehicle);
}));
router.get("/:id/history", asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);
  if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
  const challans = await Challan.find({ vehicle: vehicle._id }).populate("officer", "name").sort({ violationDate: -1 });
  res.json({ vehicle, challans });
}));
module.exports = router;
