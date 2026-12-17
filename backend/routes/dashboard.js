const router = require("express").Router();
const Vehicle = require("../models/Vehicle");
const Challan = require("../models/Challan");
const { protect } = require("../middleware/auth");
router.get("/", protect, async (req, res, next) => {
  try {
    const [totalVehicles, totalChallans, paidChallans, pendingChallans, totals] = await Promise.all([
      Vehicle.countDocuments(), Challan.countDocuments(),
      Challan.countDocuments({ paymentStatus: "Paid" }),
      Challan.countDocuments({ paymentStatus: "Pending" }),
      Challan.aggregate([{ $match: { paymentStatus: "Paid" } }, { $group: { _id: null, total: { $sum: "$fineAmount" } } }])
    ]);
    res.json({ totalVehicles, totalChallans, paidChallans, pendingChallans, totalFineCollected: totals[0]?.total || 0 });
  } catch (e) { next(e); }
});
module.exports = router;
