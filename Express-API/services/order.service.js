const orderModel = require("../models/order.model");
const productModel = require("../models/product.model");


// create order
module.exports.CreateOrder = async ({ userId, items, fullName, phone, address, city, pincode, paymentMethod }) => {
  let totalAmount = 0;
  let orderItems = [];

  for (let item of items) {
    const productId = item.productId;
    const product = await productModel.findOne({ _id: productId });

    if (!product) throw new Error(`Product Not Found: ${productId}`);

    // Calculate discounted price if applicable
    const actualPrice = product.discount 
      ? product.price - Math.round((product.price * product.discount) / 100) 
      : product.price;

    const itemsTotal = actualPrice * item.quantity;
    totalAmount += itemsTotal;

    orderItems.push({
      productId: product._id,
      quantity: item.quantity,
      price: actualPrice,
      total: itemsTotal,
    });
  }

  return await orderModel.create({
    userId,
    items: orderItems,
    totalbill: totalAmount,
    shippingAddress: {
      fullName,
      phone,
      address,
      city,
      pincode
    },
    paymentMethod
  });
};

// get order history for a specific user
module.exports.GetOrder = async(userId)=>{
    return await orderModel.find({userId}).sort({ createdAt: -1 });
}

// get all orders (Admin only)
module.exports.GetAllOrders = async () => {
  return await orderModel.find().populate("userId", "username email").sort({ createdAt: -1 });
};

// update order status
module.exports.UpdateStatus = async (orderId, status) => {
  return await orderModel.findByIdAndUpdate(orderId, { status }, { new: true });
};