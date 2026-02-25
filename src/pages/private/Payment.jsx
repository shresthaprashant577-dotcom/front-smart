import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Payment.css";

export default function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart = [], total = 0, orderType = "", tableNo = "", address = "" } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.05;
  const deliveryFee = orderType === "delivery" ? 80 : 0;
  const grandTotal = subtotal + tax + deliveryFee;

  const handlePayment = () => {
    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }

    alert(`Payment method: ${paymentMethod}. Total: Rs. ${grandTotal.toFixed(2)}`);
    navigate("/dashboard");
  };

  return (
    <div className="payment-page">
      <div className="payment-wrapper">
        <div className="payment-summary">
          <h2>Order Summary</h2>

          <div className="summary-list">
            {cart.length === 0 ? (
              <p className="empty-state">No items in cart</p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="summary-item">
                  <div>
                    <strong>{item.name}</strong>
                    <span className="summary-meta">Qty {item.qty}</span>
                  </div>
                  <span>Rs. {(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))
            )}
          </div>

          <div className="summary-totals">
            <div>
              <span>Subtotal</span>
              <span>Rs. {subtotal.toFixed(2)}</span>
            </div>
            <div>
              <span>Tax (5%)</span>
              <span>Rs. {tax.toFixed(2)}</span>
            </div>
            {orderType === "delivery" && (
              <div>
                <span>Delivery Fee</span>
                <span>Rs. {deliveryFee.toFixed(2)}</span>
              </div>
            )}
            <div className="total-line">
              <span>Total</span>
              <span>Rs. {grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="payment-methods">
          <div className="payment-header">
            <h2>Payment Method</h2>
            <p>
              {orderType === "delivery" ? "Delivery" : orderType === "dinein" ? "Dine-in" : "Pickup"}
              {orderType === "delivery" && address ? ` • ${address}` : ""}
            </p>
          </div>

          <div className="method-grid">
            <label className={`method-card ${paymentMethod === "cod" ? "active" : ""}`}>
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <div>
                <strong>Cash on Delivery (COD)</strong>
                <span>Pay when order arrives</span>
              </div>
            </label>

            <label className={`method-card ${paymentMethod === "khalti" ? "active" : ""}`}>
              <input
                type="radio"
                name="payment"
                value="khalti"
                checked={paymentMethod === "khalti"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <div>
                <strong>Khalti (Nepali payment)</strong>
                <span>Mobile payment platform</span>
              </div>
            </label>

            <label className={`method-card ${paymentMethod === "esewa" ? "active" : ""}`}>
              <input
                type="radio"
                name="payment"
                value="esewa"
                checked={paymentMethod === "esewa"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <div>
                <strong>eSewa (Nepali payment)</strong>
                <span>Online payment service</span>
              </div>
            </label>
          </div>

          {orderType === "delivery" && (
            <div className="billing-address">
              <label>Billing Address</label>
              <input
                type="text"
                placeholder="Enter billing address"
                defaultValue={address}
              />
            </div>
          )}

          <button className="place-order-btn" onClick={handlePayment}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
