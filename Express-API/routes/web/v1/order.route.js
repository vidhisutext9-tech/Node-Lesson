const express = require("express");
const router = express.Router();
const userMiddleware = require("../../../middlewares/user.middleware")
const orderController = require("../../../controllers/order.controller")

// create order
router.post("/add", userMiddleware.authUser, orderController.CreateOrder)

// get order - user's own orders
router.get("/all", userMiddleware.authUser, orderController.GetOrder)

// Admin: get all orders from all users
router.get("/admin/all", userMiddleware.authUser, orderController.AllOrders)

// Admin: update order status
router.put("/status", userMiddleware.authUser, orderController.UpdateStatus)

module.exports = router;