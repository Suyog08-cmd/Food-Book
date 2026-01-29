import { useLocation, useNavigate } from "react-router-dom";
import "./Success.css";

const Success = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // SAFETY GUARD
  if (!location.state) {
    return (
      <div className="success-empty">
        <h2>No order found</h2>
        <button onClick={() => navigate("/")}>Back to Menu</button>
      </div>
    );
  }

  const { orderId, totalAmount } = location.state;

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="checkmark">✔</div>

        <h2>Payment Successful!</h2>

        <p className="success-text">Your order has been placed successfully.</p>

        <div className="order-details">
          <p>
            <strong>Order ID:</strong>
            <br />
            {orderId}
          </p>

          <p>
            <strong>Amount Paid:</strong>
            <br />₹{totalAmount}
          </p>
        </div>

        <button onClick={() => navigate("/")}>Back to Menu</button>
      </div>
    </div>
  );
};

export default Success;
