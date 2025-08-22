import { Link, useNavigate } from "react-router-dom";

const API_BASE_URL = "http://localhost:8080/api";

// Receive cartItems and clearCart as props
const CartPage = ({ cartItems, clearCart, removeFromCart }) => {
  const navigate = useNavigate();

  const handleBuy = () => {
    alert("Purchased successfully!");
    clearCart();
    navigate("/");
  };
  // ... The rest of the component logic remains the same
  if (cartItems.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h2>Your cart is empty</h2>
        <Link to="/" className="btn btn-primary mt-3">
          Go Shopping
        </Link>
      </div>
    );
  }
  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>
      <ul className="list-group my-4">
        {cartItems.map((item) => (
          <li
            key={item.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div className="d-flex align-items-center">
              <img
                src={`${API_BASE_URL}/product/${item.id}/image`}
                alt={item.name}
                style={{
                  width: "50px",
                  height: "50px",
                  objectFit: "cover",
                  marginRight: "15px",
                }}
              />
              {item.name}
            </div>
            <div className="d-flex align-items-center">
              <span className="me-4">${item.price.toFixed(2)}</span>
              {/* 2. Add the "Remove" button */}
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="d-flex justify-content-between align-items-center">
        <h3>Total: ${totalPrice.toFixed(2)}</h3>
        <button className="btn btn-success btn-lg" onClick={handleBuy}>
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default CartPage;
