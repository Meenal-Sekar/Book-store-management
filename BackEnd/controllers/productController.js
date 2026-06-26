const Product = require("../models/Product");

exports.createProduct = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const { bookName, price } = req.body;

    if (!bookName || !price) {
      return res.status(400).json({
        message: "Book name and price required",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Image not received",
      });
    }

    const product = await Product.create({
      bookName,
      price,
      image: req.file.filename,
    });

    res.status(201).json(product);
  } catch (err) {
    console.log("ERROR:", err);

    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};