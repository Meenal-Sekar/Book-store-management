const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    bookName: { type: String, required: true },
    price: { type: Number, required: true },
    image: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);