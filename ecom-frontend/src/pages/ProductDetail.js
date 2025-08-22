import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProductById, deleteProduct } from "../services/productService";

const API_BASE_URL = "http://localhost:8080/api";

const ProductDetail = () => {
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await getProductById(id);
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching product details:", error);
      }
    };
    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct(id);
        alert("Product deleted successfully.");
        navigate("/"); // Redirect to home page after deletion
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Failed to delete product.");
      }
    }
  };

  if (!product) {
    return (
      <div className="container mt-4">
        <h2>Product not found or loading...</h2>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6 mb-4">
          <img
            src={`${API_BASE_URL}/product/${product.id}/image`}
            className="img-fluid rounded shadow-sm"
            alt={product.name}
          />
        </div>
        <div className="col-md-6">
          {/* Product Name */}
          <h2>{product.name}</h2>

          {/* Brand and Category */}
          <h5 className="text-muted">By {product.brand}</h5>
          <p className="text-secondary">Category: {product.category}</p>
          <hr />

          {/* Description */}
          <p className="lead">{product.description}</p>

          {/* Price */}
          <h3>Price: ${product.price?.toFixed(2)}</h3>

          {/* Availability Status Badge */}
          <p>
            <strong>Status: </strong>
            {product.productAvailable ? (
              <span className="badge bg-success">Available</span>
            ) : (
              <span className="badge bg-danger">Unavailable</span>
            )}
          </p>

          {/* Stock Quantity */}
          <p>
            <strong>In Stock:</strong> {product.stockQuantity} units
          </p>

          {/* Release Date */}
          {product.releaseDate && (
            <p className="mt-4">
              <small className="text-muted">
                Release Date:{" "}
                {new Date(product.releaseDate).toLocaleDateString()}
              </small>
            </p>
          )}

          <div className="mt-4">
            <Link to="/" className="btn btn-primary me-2">
              Back to Products
            </Link>
            <Link
              to={`/edit-product/${product.id}`}
              className="btn btn-warning me-2"
            >
              Edit
            </Link>
            <button onClick={handleDelete} className="btn btn-danger">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
