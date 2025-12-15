import "../../styles/published.css";
import { useMainContext } from "../../context/MainContext";
import { ProductCard } from "./Products";

export default function Published() {
  const { products, loading } = useMainContext();

  const publishedProducts = products.filter(p => p.isActive === true);

  if (loading) return <p>Loading...</p>;

  if (publishedProducts.length === 0) {
    return (
      <div className="published-wrapper">
        <div className="published-card">
          <img src="/iconoir_grid.png" alt="" />
          <h3>No Published Products</h3>
          <p>Your Published Products will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {publishedProducts.map(item => (
        <ProductCard key={item._id} product={item} />
      ))}
    </div>
  );
}
