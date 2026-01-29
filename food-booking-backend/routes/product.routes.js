const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

/* ======================
   GET PRODUCTS (USER)
   ====================== */
router.get("/", async (req, res) => {
  const products = await Product.find({ available: true });
  res.json(products);
});

/* ======================
   GET ALL PRODUCTS (MANAGER)
   ====================== */
router.get("/all", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

/* ======================
   ADD PRODUCT
   ====================== */
router.post("/", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

/* ======================
   EDIT PRODUCT
   ====================== */
router.put("/:id", async (req, res) => {
  const { name, price } = req.body;

  await Product.findByIdAndUpdate(req.params.id, {
    name,
    price,
  });

  res.send("Product updated");
});

/* ======================
   HIDE / UNHIDE PRODUCT
   ====================== */
router.put("/toggle/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  product.available = !product.available;
  await product.save();

  res.json(product);
});

module.exports = router;
