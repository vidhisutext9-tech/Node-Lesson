require("dotenv").config();
const mongoose = require("mongoose");
const userModel = require("./models/user.model");

mongoose
  .connect(process.env.MONGO_URL || "mongodb://127.0.0.1:27017/ecommerce")
  .then(async () => {
    console.log("Connected to MongoDB!");
    const emails = ["vidhi@gmail.com", "desaidisha992@gmail.com", "admin@mystore.com"];
    
    const result = await userModel.updateMany(
      { email: { $in: emails } },
      { $set: { role: "admin" } }
    );
    
    console.log(`Updated ${result.modifiedCount} users to Admin role.`);
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
