const express = require("express");
const multer = require("multer");
const path = require("path");

const {
  addProduct,
  getProducts,
  changeStatus,
  deleteProduct,
} = require("../controller/ProductController");

const router = express.Router();

/* 🔹 MULTER SETUP */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/products");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

/* 🔹 ROUTES */
router.post("/create", upload.array("images", 5), addProduct);
router.get("/", getProducts);
router.get("/:id", getProducts);
router.put("/status/:id", changeStatus);
router.delete("/:id", deleteProduct);

module.exports = router;
