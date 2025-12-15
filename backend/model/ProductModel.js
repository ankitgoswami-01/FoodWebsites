const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
      trim: true,
    },

    productType: {
      type: String,
      enum: ["food", "electronics", "clothes", "beauty", "others"],
      required: true,
    },

    quantityStock: {
      type: Number,
      required: true,
      min: 0,
    },

    mrp: {
      type: Number,
      required: true,
      min: 0,
    },

    sellingPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    brandName: {
      type: String,
      required: true,
      trim: true,
    },

    exchangeReturn: {
      type: Boolean,
      default: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    // 🔥 BASE64 IMAGE URLs
    images: { type: [String], required: true } // 🔥 array of base64 strings
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
