import { useNavigate, Outlet } from "react-router-dom";
import "../../styles/products.css";
import { useMainContext } from "../../context/MainContext";
import { useEffect, useState } from "react";
import { deleteProduct, toggleProductStatus } from "../../api-calls/product";

export default function Products() {
  const navigate = useNavigate();
  const { products } = useMainContext();

  useEffect(() => {
    console.log(products);
  }, [products]);

  const hasProducts = products && products.length > 0;

  return (
    <div className="products-page">
      {hasProducts ? (
        <>
          <div className="products-header">
            <h2>Products</h2>
            <button className="add-btn" onClick={() => navigate("create")}>
              + Add Product
            </button>
          </div>

          <div className="products-grid">
            {products.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </>
      ) : (
        <EmptyState onAdd={() => navigate("create")} />
      )}

      <Outlet />
    </div>
  );
}

/* ================= PRODUCT CARD ================= */

function ProductCard({ product }) {
   const { fetchProducts } = useMainContext(); 
  const BASE_URL = "http://localhost:5000";
  const navigate = useNavigate();

  const images = product.images || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  


  

 const handleDelete = async () => {
  if (!window.confirm("Delete this product?")) return;
  try {
    setLoading(true);
    await deleteProduct(product._id);
    await fetchProducts(); // 🔥 THIS IS REQUIRED
  } finally {
    setLoading(false);
  }
};


 const handleToggleStatus = async () => {
  try {
    setLoading(true);
    await toggleProductStatus(product._id, !product.isActive);
    await fetchProducts(); // 🔥 must
  } finally {
    setLoading(false);
  }
};


  const handleEdit = () => {
    navigate(`/dashboard/products/edit/${product._id}`);
  };

  /* ================= UI ================= */

  return (
   <div className="product-card">

  {/* IMAGE + DOTS WRAPPER */}
  <div className="image-slider">

    {/* IMAGE */}
    <div className="image-wrapper">
      {images.length > 0 ? (
        <img
          src={`${BASE_URL}/uploads/products/${images[activeIndex]}`}
          alt={product.productName}
        />
      ) : (
        <div className="image-placeholder">No Image</div>
      )}
    </div>

    {/* DOTS – JUST BELOW IMAGE */}
    {images.length > 1 && (
      <div className="dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${activeIndex === index ? "active" : ""}`}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    )}

  </div>

  {/* TITLE */}
  

  {/* INFO */}
  <div className="info">
    <h3 className="product-title">{product.productName}</h3>
    <p><span>Product type -</span><span>{product.productType}</span></p>
    <p><span>Quantity Stock -</span><span>{product.quantityStock}</span></p>
    <p><span>MRP -</span><span>₹ {product.mrp}</span></p>
    <p><span>Selling Price -</span><span>₹ {product.sellingPrice}</span></p>
    <p><span>Brand Name -</span><span>{product.brandName}</span></p>
    <p><span>Total Number of images -</span><span>{images.length}</span></p>
    <p>
      <span>Exchange Eligibility -</span>
      <span>{product.exchangeReturn ? "YES" : "NO"}</span>
    </p>
  </div>


  <div className="card-actions">
   <button
   type="button"
  className={product.isActive ? "unpublish" : "publish"}
  onClick={handleToggleStatus}
>
  {product.isActive ? "Unpublish" : "Publish"}
</button>

    <button type="button"  className="edit" onClick={handleEdit} disabled={loading} >Edit</button>
    <button type="button"  className="delete" onClick={handleDelete} disabled={loading}>🗑</button>
  </div>

</div>

  );
}

/* ================= EMPTY STATE ================= */

function EmptyState({ onAdd }) {
  return (
    <div className="products-wrapper">
      <div className="products-card">
        <h3>Feels a little empty over here...</h3>
        <button onClick={onAdd}>Add your Products</button>
      </div>
    </div>
  );
}


export { ProductCard };
