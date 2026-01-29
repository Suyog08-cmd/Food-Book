const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

/* =========================
   CREATE ORDER (IMPORTANT)
   ========================= */
router.post("/", async (req, res) => {
  try {
    const order = new Order({
      userName: req.body.userName,
      items: req.body.items,
      totalAmount: req.body.totalAmount,
      paymentMode: "QR",
      paymentStatus: "PENDING",
      orderStatus: "PENDING",
    });

    await order.save();
    res.json(order);
  } catch (error) {
    console.error("ORDER CREATE ERROR:", error);
    res.status(500).json({ message: "Order creation failed" });
  }
});

/* =========================
   UPDATE PAYMENT STATUS
   ========================= */
router.put("/pay/:orderId", async (req, res) => {
  const { orderId } = req.params;

  await Order.findByIdAndUpdate(orderId, {
    paymentStatus: "SUCCESS",
  });

  res.json({ message: "Payment Successful" });
});

/* =========================
   GET ORDERS (MANAGER)
   ========================= */
router.get("/", async (req, res) => {
  const orders = await Order.find({
    orderStatus: "PENDING",
    paymentStatus: "SUCCESS",
  });
  res.json(orders);
});

/* =========================
   COMPLETE ORDER
   ========================= */
router.put("/complete/:id", async (req, res) => {
  await Order.findByIdAndUpdate(req.params.id, {
    orderStatus: "COMPLETED",
  });

  res.send("Order Completed");
});

module.exports = router;
