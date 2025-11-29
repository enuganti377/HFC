import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import DEVANSHI from "../images/DEVANSHI.png";

export default function Buy() {
  const navigate = useNavigate();


 

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pincode: "",
    locality: "",
    address: "",
    city: "",
    state: "",
    landmark: "",
    alternatePhone: "",
    addressType: "Home",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const { name, phone, pincode, locality, address, city, state } = formData;
    if (!name || !phone || !pincode || !locality || !address || !city || !state) {
      alert("⚠️ Please fill all required fields");
      return;
    }

    alert(
      `✅ Order Confirmed!\nName: ${formData.name}\nPhone: ${formData.phone}\nPincode: ${formData.pincode}\nAddress: ${formData.address}, ${formData.locality}, ${formData.city}, ${formData.state}\nTotal: ₹${totalPrice}`
    );
    navigate("/");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "50px",
        padding: "40px",
        backgroundColor: "#f5f7fa",
        minHeight: "100vh",
        flexWrap: "wrap",
      }}
    >
      {/* LEFT SIDE - IMAGE + TEXT */}
      <div style={{ textAlign: "center", width: "400px" }}>
        <img
          src={DEVANSHI}
          alt="product"
          style={{
            height: "400px",
            width: "400px",
            borderRadius: "500px",
            marginBottom: "20px",
            objectFit: "cover",
          }}
        />
        <h1
          style={{
            fontFamily: "Kranky, cursive",
            color: "#19421f",
            fontSize: "1.5rem",
            lineHeight: "1.6",
          }}
        >
          Raising quality, <br />
          building trust <br />
          and delivering health with every feather
        </h1>
      </div>

      {/* RIGHT SIDE - ADDRESS FORM */}
      <div
        style={{
          background: "#fff",
          padding: "30px",
          width: "600px",
          borderRadius: "10px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h3 style={{ marginBottom: "20px", color: "#333" }}>ADD THE ADDRESS</h3>

        {/* Row 1 */}
        <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            style={{
              flex: 1,
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "1rem",
            }}
          />
          <input
            type="tel"
            name="phone"
            placeholder="10-digit mobile number"
            value={formData.phone}
            onChange={handleChange}
            style={{
              flex: 1,
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "1rem",
            }}
          />
        </div>

        {/* Row 2 */}
        <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            style={{
              flex: 1,
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "1rem",
            }}
          />
          <input
            type="text"
            name="locality"
            placeholder="Locality"
            value={formData.locality}
            onChange={handleChange}
            style={{
              flex: 1,
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "1rem",
            }}
          />
        </div>

        {/* Address */}
        <textarea
          name="address"
          placeholder="Address (Area and Street)"
          value={formData.address}
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            resize: "none",
            height: "80px",
            marginBottom: "15px",
          }}
        />

        {/* City + State */}
        <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
          <input
            type="text"
            name="city"
            placeholder="City/District/Town"
            value={formData.city}
            onChange={handleChange}
            style={{
              flex: 1,
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "1rem",
            }}
          />
          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            style={{
              flex: 1,
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "1rem",
            }}
          >
            <option value="">--Select State--</option>
            <option value="Telangana">Telangana</option>
            <option value="Andhra Pradesh">Andhra Pradesh</option>
          </select>
        </div>

        {/* Landmark + Alternate Phone */}
        <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
          <input
            type="text"
            name="landmark"
            placeholder="Landmark (Optional)"
            value={formData.landmark}
            onChange={handleChange}
            style={{
              flex: 1,
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "1rem",
            }}
          />
          <input
            type="tel"
            name="alternatePhone"
            placeholder="Alternate Phone (Optional)"
            value={formData.alternatePhone}
            onChange={handleChange}
            style={{
              flex: 1,
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              fontSize: "1rem",
            }}
          />
        </div>

        {/* Address Type */}
        <div
          style={{
            display: "flex",
            gap: "15px",
            marginBottom: "20px",
            fontSize: "0.95rem",
          }}
        >
          <label>
            <input
              type="radio"
              name="addressType"
              value="Home"
              checked={formData.addressType === "Home"}
              onChange={handleChange}
            />{" "}
            Home (All day delivery)
          </label>
          <label>
            <input
              type="radio"
              name="addressType"
              value="Work"
              checked={formData.addressType === "Work"}
              onChange={handleChange}
            />{" "}
            Work (Delivery 10 AM - 5 PM)
          </label>
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "15px" }}>
          <button
            onClick={handleSubmit}
            style={{
              flex: 1,
              backgroundColor: "#ff6f00",
              color: "white",
              border: "none",
              padding: "12px",
              fontWeight: "bold",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            SAVE AND DELIVER HERE
          </button>
          <button
            onClick={() => navigate(-1)}
            style={{
              flex: 1,
              background: "none",
              color: "#2874f0",
              border: "none",
              padding: "12px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
}
