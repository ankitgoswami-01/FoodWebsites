require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ STATIC IMAGE SERVE
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/uploads", express.static("uploads"));

// ✅ ROUTER IMPORT
const productRouter = require("./router/ProductRouter");

// ✅ ROUTER MOUNT
app.use("/api/products", productRouter);

// test route
app.get("/", (req, res) => {
  res.send("SERVER + MONGO + ROUTES OK");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
      console.log("🔥 SERVER LISTENING ON", PORT);
    });
  })
  .catch((err) => {
    console.error("❌ Mongo error:", err);
  });
