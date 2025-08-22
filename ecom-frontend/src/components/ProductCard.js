import { Link } from "react-router-dom";

// We reference the backend URL directly for the image source
const API_BASE_URL = "http://localhost:8080/api";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="col">
      <div className="card h-100">
        <img
          src={`${API_BASE_URL}/product/${product.id}/image`}
          className="card-img-top"
          alt={product.name}
          style={{ height: "200px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text">${product.price.toFixed(2)}</p>
          <p className="card-text text-muted">{product.description}</p>
        </div>
        <div className="card-footer d-flex justify-content-between">
          <Link
            to={`/product/${product.id}`}
            className="btn btn-sm btn-outline-info"
          >
            View
          </Link>
          {/* Use the prop directly in the onClick handler */}
          <button
            onClick={() => addToCart(product)}
            className="btn btn-sm btn-primary"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
