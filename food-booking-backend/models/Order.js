const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    userId: mongoose.Schema.Types.ObjectId,
    userName: String,
    items: Array,
    totalAmount: Number,
    paymentMode: String,
    paymentStatus: String,
    orderStatus: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);
