require("dotenv").config();
const mongoose = require("mongoose");
const userModel = require("./models/user.model");

mongoose
  .connect(process.env.MONGO_URL || "mongodb://127.0.0.1:27017/ecommerce")
  .then(async () => {
    console.log("Connected to MongoDB!");

    // Check if admin already exists
    const existingAdmin = await userModel.findOne({ email: "admin@mystore.com" });
    if (existingAdmin) {
      console.log("Admin already exists. Password is: admin123");
      process.exit(0);
    }

    // Create Admin
    const hashedPassword = await userModel.hashPassword("admin123");
    await userModel.create({
      username: "superadmin",
      email: "admin@mystore.com",
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin created successfully!");
    console.log("Email: admin@mystore.com");
    console.log("Password: admin123");

    process.exit(0);
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
    process.exit(1);
  });
