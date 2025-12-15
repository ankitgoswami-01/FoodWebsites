import { createContext, useContext, useEffect, useState } from "react";

const MainContext = createContext();

export const MainProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();

      // ✅ MAIN FIX
      setProducts(data.products || data.data || []);

    } catch (err) {
      console.error("Fetch products error:", err);
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <MainContext.Provider
      value={{
        products,
        loading,
        error,
        fetchProducts,
        setProducts,
      }}
    >
      {children}
    </MainContext.Provider>
  );
};

export const useMainContext = () => useContext(MainContext);
export default MainContext;
