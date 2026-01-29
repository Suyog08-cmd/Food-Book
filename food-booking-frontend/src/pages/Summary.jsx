import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Summary.css";

const Summary = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // EMPTY CART GUARD
  if (cart.length === 0) {
    return (
      <div className="summary-empty">
        <h2>No items in cart</h2>
        <button onClick={() => navigate("/")}>Back to Menu</button>
      </div>
    );
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const tax = Math.round(subtotal * 0.05); // 5% tax
  const total = subtotal + tax;

  // CONFIRM ORDER
  const placeOrder = async () => {
    try {
      setLoading(true);

      const res = await API.post("/orders", {
        items: cart,
        totalAmount: total,
        paymentStatus: "PENDING",
        orderStatus: "PENDING",
      });

      navigate("/payment", {
        state: {
          orderId: res.data._id,
          totalAmount: total,
        },
      });
    } catch {
      alert("Order failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="summary-page">
      <div className="summary-card">
        <h2>🧾 Order Summary</h2>

        <div className="summary-items">
          {cart.map((item) => (
            <div key={item._id} className="summary-item">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <hr />

        <div className="summary-item">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>

        <div className="summary-item">
          <span>Tax (5%)</span>
          <span>₹{tax}</span>
        </div>

        <div className="summary-total">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        <button className="confirm-btn" onClick={placeOrder} disabled={loading}>
          {loading ? "Placing Order..." : "Confirm Order"}
        </button>
      </div>
    </div>
  );
};

export default Summary;
