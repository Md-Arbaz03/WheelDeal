import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { getAllProducts, searchProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import disconnectImage from "../assets/unplugged.png";

const Home = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  // const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";

  const fetchProducts = useCallback(async () => {
    setIsLoading(true); // Start loading
    setError(null); // Clear previous errors
    try {
      const response = keyword
        ? await searchProducts(keyword)
        : await getAllProducts();
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      setError(
        "Could not connect to the server. Please make sure the backend is running."
      );
      setProducts([]); // Clear any stale product data
    } finally {
      setIsLoading(false);
    }
  }, [keyword]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const renderContent = () => {
    // If there's an error, show the disconnect image and message
    if (error) {
      return (
        <div className="text-center mt-5">
          <img
            src={disconnectImage}
            alt="Not Connected"
            style={{ width: "250px", marginBottom: "20px" }}
          />
          <h2>Connection Failed</h2>
          <p className="text-muted">{error}</p>
          <button className="btn btn-primary" onClick={fetchProducts}>
            Try Again
          </button>
        </div>
      );
    }

    // While loading, show a loading message
    if (isLoading) {
      return <h4 className="text-center mt-5">Loading products...</h4>;
    }

    // If no products are found after loading
    if (products.length === 0) {
      // Show a different message if the user searched for something
      const message = keyword
        ? `No products found for "${keyword}"`
        : "No products available.";
      return <h4 className="text-center mt-5">{message}</h4>;
    }

    // Otherwise, show the products
    return (
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
        {products.map((product) => (
          // Pass the addToCart function down to each card
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="container mt-4">
      {/* The heading can also reflect the search */}
      <h1 className="mb-4">
        {keyword ? `Search Results for "${keyword}"` : "Our Products"}
      </h1>

      {renderContent()}
    </div>
  );
};

export default Home;
