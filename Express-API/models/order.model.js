const mongoose = require("mongoose");

let OrderSchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
  items: [
    { productId: String, quantity: Number, price: Number, total: Number },
  ],
  totalbill: {
    type: Number,
  },
  shippingAddress: {
    fullName: String,
    phone: String,
    address: String,
    city: String,
    pincode: String,
  },
  paymentMethod: {
    type: String,
    enum: ["cod", "online"],
    default: "cod",
  },
  status: {
    type: String,
    enum: ["pending", "confirmed", "dispatch", "complete", "cancel"],
    default: "pending",
  },
});

module.exports = mongoose.model("order", OrderSchema);
