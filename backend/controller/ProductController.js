const Product = require("../model/ProductModel");

exports.addProduct = async (req, res) => {
  try {
    console.log("BODY 👉", req.body);
    console.log("FILES 👉", req.files);

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one image is required",
      });
    }

    const images = req.files.map((file) => file.filename);

    const product = await Product.create({
      productName: req.body.productName,
      productType: req.body.productType,
      quantityStock: Number(req.body.quantityStock),
      mrp: Number(req.body.mrp),
      sellingPrice: Number(req.body.sellingPrice),
      brandName: req.body.brandName,
      exchangeReturn: req.body.exchangeReturn === "true",
      isActive: true,
      images,
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      data: product,
    });
  } catch (error) {
    console.log("❌ CREATE ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


exports.getProducts = async (req, res) => {
  try {
    const { id } = req.params;

    const products = id
      ? await Product.findById(id)
      : await Product.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


exports.changeStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndUpdate(
      id,
      { isActive: req.body.isActive },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Status updated",
      data: product,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};


exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await Product.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
