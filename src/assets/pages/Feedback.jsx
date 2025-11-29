import React, { useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Feedback() {
  const location = useLocation();
  const navigate = useNavigate();

 
  const [cart, setCart] = useState(location.state?.cart || []);

  
  const totalPrice = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.count, 0);
  }, [cart]);

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id && item.count > 1
            ? { ...item, count: item.count - 1 }
            : item
        )
        .filter((item) => item.count > 0)
    );
  };

  const remove = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    navigate("/buy", { state: { cart, totalPrice } });
  };

  return (
    <div style={{ marginTop: "50px", padding: "20px", textAlign: "center" }}>
      <h2> Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items added yet.</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "center",
              borderBottom: "1px solid gray",
              margin: "20px auto",
              padding: "10px",
              borderRadius: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              height: "350px",
              width: "600px",
              justifyContent: "space-between",
            }}
          >
            <img
              src={item.image}
              alt={item.item}
              style={{
                width: "200px",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
            <div style={{ flex: 1 }}>
              <h1
                style={{
                  fontFamily: "Algerian",
                  color: "brown",
                  marginBottom: "10px",
                }}
              >
                {item.item}
              </h1>
              <h3>Price: ₹{item.price}</h3>

              <div>
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  style={{
                    padding: "5px 10px",
                    backgroundColor: "#ff7f50",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    marginRight: "10px",
                  }}
                >
                  -
                </button>

                <span>{item.count}</span>

                <button
                  onClick={() => increaseQuantity(item.id)}
                  style={{
                    padding: "5px 10px",
                    backgroundColor: "#ff7f50",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    marginLeft: "10px",
                  }}
                >
                  +
                </button>

                <button
                  onClick={() => remove(item.id)}
                  style={{
                    backgroundColor: "#ff7f50",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    color: "white",
                    fontSize: "1rem",
                    marginLeft: "20px",
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h2>Total Price: ₹{totalPrice.toFixed(2)}</h2>

          <button
            onClick={placeOrder}
            style={{
              marginTop: "10px",
              backgroundColor: "#ff7f50",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "10px 20px",
              cursor: "pointer",
              fontSize: "1.5rem",
            }}
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}
