import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const { address, cart, totalPrice } = location.state || {};

  if (!cart || cart.length === 0) {
    return <p>No order data found. Please add items to your cart first.</p>;
  }

  const handlePaymentSuccess = () => {
    alert("Payment successful! Thank you for your order.");
    navigate("/"); // redirect home or to order confirmation page
  };

  return (
    <div style={{ padding: 20, textAlign: "center" }}>
      <h1>💳 Payment Page</h1>
      <h2>Order Summary</h2>
      <p><strong>Delivery Address:</strong> {address}</p>
      <h3>Total: ₹{totalPrice.toFixed(2)}</h3>

      {/* Here you can add real payment integration or dummy buttons */}
      <button
        onClick={handlePaymentSuccess}
        style={{
          marginTop: 20,
          padding: "10px 20px",
          fontSize: "1.2rem",
          cursor: "pointer",
          borderRadius: "8px",
          backgroundColor: "blue",
          color: "white",
          border: "none",
        }}
      >
        Pay Now
      </button>
    </div>
  );
}
