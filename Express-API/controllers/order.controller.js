const orderService = require("../services/order.service");

// create order
module.exports.CreateOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { items, ...shippingDetails } = req.body;

    const order = await orderService.CreateOrder({ userId, items, ...shippingDetails });

    if (!order) {
      return res.status(404).json("Products not Found");
    }

    return res
      .status(200)
      .json({ message: "Order Created Successfully", order });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// get order details and show order status (User)
module.exports.GetOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const order = await orderService.GetOrder(userId);
    return res.status(200).json({ message: "Orders Fetched Successfully", order });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// get all orders (Admin)
module.exports.AllOrders = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized access" });
    }
    const order = await orderService.GetAllOrders();
    return res.status(200).json({ message: "All Orders Fetched", order });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// update status (Admin)
module.exports.UpdateStatus = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized access" });
    }
    const { orderId, status } = req.body;
    const order = await orderService.UpdateStatus(orderId, status);
    return res.status(200).json({ message: "Status Updated", order });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
