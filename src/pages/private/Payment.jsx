import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Payment.css";

export default function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart = [], total = 0, orderType = "", tableNo = "", address = "" } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("");
  const [esewaNumber, setEsewaNumber] = useState("");
  const [khaltiNumber, setKhaltiNumber] = useState("");

  const handlePayment = () => {
    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }

    if (paymentMethod === "esewa" && !esewaNumber) {
      alert("Please enter your eSewa number!");
      return;
    }

    if (paymentMethod === "khalti" && !khaltiNumber) {
      alert("Please enter your Khalti number!");
      return;
    }

    // Simulate payment processing
    if (paymentMethod === "cod") {
      alert("Order placed! Pay cash on delivery.");
      navigate("/dashboard");
    } else if (paymentMethod === "esewa") {
      alert(`Payment of Rs. ${total} via eSewa successful!`);
      navigate("/dashboard");
    } else if (paymentMethod === "khalti") {
      alert(`Payment of Rs. ${total} via Khalti successful!`);
      navigate("/dashboard");
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-container">
        <h2>💳 Payment</h2>

        {/* Order Summary */}
        <div className="order-summary-section">
          <h3>Order Summary</h3>
          {cart.length > 0 ? (
            <>
              {cart.map((item) => (
                <div key={item.id} className="summary-item">
                  <span>{item.qty}x {item.name}</span>
                  <span>Rs. {item.price * item.qty}</span>
                </div>
              ))}
              <div className="summary-total">
                <strong>Total Amount:</strong>
                <strong>Rs. {total}</strong>
              </div>
              <div className="order-details">
                <p><strong>Order Type:</strong> {orderType === "dinein" ? "🍽️ Dine-In" : "🏠 Home Delivery"}</p>
                {orderType === "dinein" && <p><strong>Table:</strong> {tableNo}</p>}
                {orderType === "delivery" && <p><strong>Address:</strong> {address}</p>}
              </div>
            </>
          ) : (
            <p>No items in cart</p>
          )}
        </div>

        {/* Payment Methods */}
        <div className="payment-methods">
          <h3>Select Payment Method</h3>

          {/* eSewa */}
          <div className={`payment-option ${paymentMethod === "esewa" ? "selected" : ""}`}>
            <label>
              <input
                type="radio"
                name="payment"
                value="esewa"
                checked={paymentMethod === "esewa"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <div className="payment-info">
                <span className="payment-logo">📱</span>
                <div>
                  <strong>eSewa</strong>
                  <p>Pay with eSewa wallet</p>
                </div>
              </div>
            </label>
            {paymentMethod === "esewa" && (
              <input
                type="text"
                placeholder="Enter eSewa Number"
                value={esewaNumber}
                onChange={(e) => setEsewaNumber(e.target.value)}
                className="payment-input"
              />
            )}
          </div>

          {/* Khalti */}
          <div className={`payment-option ${paymentMethod === "khalti" ? "selected" : ""}`}>
            <label>
              <input
                type="radio"
                name="payment"
                value="khalti"
                checked={paymentMethod === "khalti"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <div className="payment-info">
                <span className="payment-logo">💜</span>
                <div>
                  <strong>Khalti</strong>
                  <p>Pay with Khalti wallet</p>
                </div>
              </div>
            </label>
            {paymentMethod === "khalti" && (
              <input
                type="text"
                placeholder="Enter Khalti Number"
                value={khaltiNumber}
                onChange={(e) => setKhaltiNumber(e.target.value)}
                className="payment-input"
              />
            )}
          </div>

          {/* Cash on Delivery */}
          <div className={`payment-option ${paymentMethod === "cod" ? "selected" : ""}`}>
            <label>
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <div className="payment-info">
                <span className="payment-logo">💵</span>
                <div>
                  <strong>Cash on Delivery</strong>
                  <p>Pay when you receive</p>
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="payment-actions">
          <button className="back-btn" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <button className="pay-btn" onClick={handlePayment}>
            {paymentMethod === "cod" ? "Place Order" : `Pay Rs. ${total}`}
          </button>
        </div>
      </div>
    </div>
  );
}
