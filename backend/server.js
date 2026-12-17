require("dotenv").config();
require("./config/dns");
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.get("/", (req, res) => res.send("Smart Traffic Violation & E-Challan API is running"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/users"));
app.use("/api/vehicles", require("./routes/vehicles"));
app.use("/api/challans", require("./routes/challans"));
app.use("/api/dashboard", require("./routes/dashboard"));
app.use((req, res) => res.status(404).json({ message: "Route not found" }));
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || (err.code === 11000 ? 409 : err.name === "ValidationError" || err.name === "CastError" ? 400 : 500);
  res.status(status).json({ message: err.code === 11000 ? "A record with this unique value already exists" : status === 500 ? "Internal server error" : err.message });
});
const PORT = process.env.PORT || 5000;
connectDB().then(() => app.listen(PORT, () => console.log(`Backend running on port ${PORT}`)))
  .catch(err => { console.error("Database connection failed:", err.message); process.exit(1); });
