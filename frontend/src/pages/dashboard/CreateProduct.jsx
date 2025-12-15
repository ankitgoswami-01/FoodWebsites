import React, { useRef, useState } from "react";
import axios from "axios";
import "../../styles/createProduct.css";
import { useNavigate } from "react-router-dom";
import { useMainContext } from "../../context/MainContext"; 

export default function CreateProduct() {
  const fileInputRef = useRef(null);
  const [isOpen, setIsOpen] = useState(true);
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  const { fetchProducts } = useMainContext(); // ✅ ADD

  const [formData, setFormData] = useState({
    productName: "",
    productType: "",
    quantityStock: "",
    mrp: "",
    sellingPrice: "",
    brandName: "",
    exchangeReturn: true,
    isActive: true,
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (images.length === 0) {
      alert("Please select at least one image");
      return;
    }

    try {
      const data = new FormData();

      data.append("productName", formData.productName);
      data.append("productType", formData.productType);
      data.append("quantityStock", Number(formData.quantityStock));
      data.append("mrp", Number(formData.mrp));
      data.append("sellingPrice", Number(formData.sellingPrice));
      data.append("brandName", formData.brandName);

      // ✅ IMPORTANT FIX
      data.append("exchangeReturn", String(formData.exchangeReturn));
      data.append("isActive", "true");

      images.forEach((file) => {
        data.append("images", file);
      });

      await axios.post(
        "http://localhost:5000/api/products/create",
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      await fetchProducts(); // ✅ CONTEXT REFRESH

      alert("✅ Product created successfully");
      navigate("/dashboard/products");
    } catch (err) {
      console.error("Create Product Error:", err);
      alert(err.response?.data?.message || "Error creating product");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="product-modal">
        <div className="modal-header">
          <h3>Add Product</h3>
          <span
            className="close-btn"
            onClick={() => {
              setIsOpen(false);
              navigate("/dashboard/products");
            }}
          >
            ×
          </span>
        </div>

        <form className="product-form" onSubmit={handleSubmit}>
          <label>Product Name</label>
          <input name="productName" onChange={handleChange} required />

          <label>Product Type</label>
          <select name="productType" onChange={handleChange} required>
            <option value="">Select</option>
            <option value="food">Food</option>
            <option value="electronics">Electronics</option>
            <option value="clothes">Clothes</option>
            <option value="beauty">Beauty</option>
            <option value="others">Others</option>
          </select>

          <label>Quantity Stock</label>
          <input name="quantityStock" type="number" onChange={handleChange} required />

          <label>MRP</label>
          <input name="mrp" type="number" onChange={handleChange} required />

          <label>Selling Price</label>
          <input name="sellingPrice" type="number" onChange={handleChange} required />

          <label>Brand Name</label>
          <input name="brandName" onChange={handleChange} required />

          <label>Upload Images</label>
          <div className="upload-box" onClick={() => fileInputRef.current.click()}>
            Click to upload images
          </div>

          <input
            type="file"
            ref={fileInputRef}
            multiple
            accept="image/*"
            hidden
            onChange={handleImageChange}
          />

          <button type="submit">Create</button>
        </form>
      </div>
    </div>
  );
}
