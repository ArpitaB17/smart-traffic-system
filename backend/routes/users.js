const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { protect, adminOnly } = require("../middleware/auth");

router.use(protect, adminOnly);
router.get("/", async (req, res, next) => {
  try { res.json(await User.find({ role: "Officer" }).select("-password").sort({ createdAt: -1 })); }
  catch (e) { next(e); }
});
router.post("/", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || !password || password.length < 8)
      return res.status(400).json({ message: "Provide name, valid email and password of at least 8 characters" });
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ message: "Email already registered" });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), role: "Officer" });
    res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role, isActive: user.isActive });
  } catch (e) { next(e); }
});
router.patch("/:id/deactivate", async (req, res, next) => {
  try {
    const user = await User.findOneAndUpdate({ _id: req.params.id, role: "Officer" }, { isActive: false }, { new: true }).select("-password");
    if (!user) return res.status(404).json({ message: "Officer not found" });
    res.json(user);
  } catch (e) { next(e); }
});
module.exports = router;
