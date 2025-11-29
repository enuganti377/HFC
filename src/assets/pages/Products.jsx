import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import feed from "../images/feed.jpg";
import check from "../images/check.png";

export default function Products() {
  const navigate = useNavigate();

 
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      item: "Chicken",
      price: 200,
      quantity: "1 kg",
      image: "https://www.theladders.com/wp-content/uploads/chicken_190503.jpg",
    },
    {
      id: 2,
      item: "Eggs",
      price: 6,
      quantity: "6 pieces",
      image: "https://bigoven-res.cloudinary.com/image/upload/v1440782851/eggs.jpg",
    },
    {
      id: 3,
      item: "Feed",
      price: 50,
      quantity: "1 kg",
      image: feed,
    },
    {
      id: 4,
      item: "Chicks",
      price: 10,
      quantity: "1 chick",
      image: check,
    },
  ];

  const addToCart = (product) => {
    
    const existing = cart.find((item) => item.id === product.id);

    let updatedCart;
    if (existing) {
    
      updatedCart = cart.map((item) =>
        item.id === product.id ? { ...item, count: item.count + 1 } : item
      );
    } else {
      
      updatedCart = [...cart, { ...product, count: 1 }];
    }

    setCart(updatedCart);
  };

  const goToCart = () => {
    navigate("/feedback", { state: { cart } });
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Products</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              height: "420px",
              width: "300px",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              margin: "20px",
              padding: "10px",
              textAlign: "center",
            }}
          >
            <img
              src={product.image}
              alt={product.item}
              style={{
                height: "200px",
                width: "200px",
                borderRadius: "10px",
                objectFit: "cover",
              }}
            />
            <h2
              style={{
                fontFamily: "Algerian",
                color: "brown",
                marginTop: "10px",
              }}
            >
              {product.item}
            </h2>
            <p>Price: ₹{product.price}</p>
            <p>Quantity: {product.quantity}</p>

            <button
              onClick={() => addToCart(product)}
              style={{
                backgroundColor: "#ff7f50",
                border: "none",
                padding: "10px 20px",
                borderRadius: "8px",
                cursor: "pointer",
                color: "white",
                fontSize: "1rem",
                marginTop: "10px",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <button
          onClick={goToCart}
          style={{
            backgroundColor: "#ff7f50",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "10px 20px",
            cursor: "pointer",
            fontSize: "1.2rem",
            marginTop: "20px",
          }}
        >
          View Cart ({cart.length})
        </button>
      )}
    </div>
  );
}
