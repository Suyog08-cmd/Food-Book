import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import API from "../services/api";
import "./Payment.css";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // SAFETY GUARD
  if (!location.state) {
    return (
      <div className="payment-empty">
        <h2>Invalid Payment Session</h2>
        <button onClick={() => navigate("/")}>Back to Menu</button>
      </div>
    );
  }

  const { orderId, totalAmount } = location.state;

  const completePayment = async () => {
    try {
      await API.put(`/orders/pay/${orderId}`);
      localStorage.removeItem("cart");

      navigate("/success", {
        state: { orderId, totalAmount },
      });
    } catch {
      alert("Payment failed");
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-card">
        <h2>💳 Complete Payment</h2>

        <p className="payment-amount">
          Amount to Pay: <strong>₹{totalAmount}</strong>
        </p>

        <div className="qr-box">
          <p>Scan QR to Pay</p>
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PAY_${orderId}_${totalAmount}`}
            alt="QR Code"
          />
        </div>

        <button className="pay-btn" onClick={completePayment}>
          Payment Done
        </button>

        <p className="note">
          (Simulated payment – click button after scanning)
        </p>
      </div>
    </div>
  );
};

export default Payment;
