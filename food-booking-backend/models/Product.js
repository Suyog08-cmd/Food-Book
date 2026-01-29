const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  category: String,
  available: Boolean,
});

module.exports = mongoose.model("Products", ProductSchema);
