require("./config/dns");
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const seedAdmin = async () => {
  try {
    console.log("Connecting to MongoDB...");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");

    const adminEmail = (
      process.env.ADMIN_EMAIL || "admin@example.com"
    ).toLowerCase().trim();

    const adminPassword =
      process.env.ADMIN_PASSWORD || "ChangeMe123!";

    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const admin = await User.findOneAndUpdate(
      { email: adminEmail },
      {
        $set: {
          name: "System Admin",
          email: adminEmail,
          password: hashedPassword,
          role: "Admin",
          isActive: true
        }
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    console.log("Admin account created/updated successfully!");
    console.log("Email:", admin.email);
    console.log("Password: Use your configured ADMIN_PASSWORD");
    console.log("Role:", admin.role);

  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
};

seedAdmin();
