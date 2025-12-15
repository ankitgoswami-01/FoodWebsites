import "../../styles/unpublished.css";
import { useMainContext } from "../../context/MainContext";
import { ProductCard } from "./Products";

export default function Unpublished() {
  const { products, loading } = useMainContext();

  
  const unpublishedProducts = products.filter(
    (p) => p.isActive === false
  );

  if (loading) return <p>Loading...</p>;

  // ✅ empty state
  if (unpublishedProducts.length === 0) {
    return (
      <div className="unpublished-wrapper">
        <div className="unpublished-card">
          <div className="unpublished-icon">
            <img src="/iconoir_grid.png" alt="" />
          </div>

          <h3>No Unpublished Products</h3>
          <p>
            Your Unpublished Products will appear here <br />
            Create your first product to publish
          </p>
        </div>
      </div>
    );
  }

  
  return (
    <div className="products-grid">
      {unpublishedProducts.map((item) => (
        <ProductCard key={item._id} product={item} />
      ))}
    </div>
  );
}
