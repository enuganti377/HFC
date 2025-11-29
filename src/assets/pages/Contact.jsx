import React from "react";
import mm from "../images/mm.png";
import back from "../images/back.png";
import email from "../images/email.png";
import ll from "../images/ll.png";
import al from "../images/al.png";

export default function Contact() {
  return (
    <div>
   
      <div
        style={{
          backgroundImage: `url(${mm})`,
          height: "30vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "20px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            fontFamily: "Kranky, cursive",
            fontSize: "4rem",
            color: "#283b2d",
            textShadow: "2px 2px 4px rgba(255,255,255,0.7)",
          }}
        >
          Contacts
        </h1>
      </div>

    
      <div
        style={{
          backgroundImage: `url(${back})`,
          height: "60vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "20px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-evenly",
            alignItems: "center",
            flexWrap: "wrap",
            width: "100%",
            gap: "40px",
          }}
        >
       
          <div
            style={{
              height: "220px",
              width: "260px",
              backgroundColor: "white",
              borderRadius: "20px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 0.3s ease",
            }}
          >
            <img
              src={email}
              alt="email"
              style={{
                height: "100px",
                width: "100px",
                marginBottom: "10px",
              }}
            />
            <h2 style={{ fontSize: "1.2rem", color: "#333" }}>
              devanshi@gmail.com
            </h2>
          </div>

          {/* --- Card 2 --- */}
          <div
            style={{
              height: "220px",
              width: "260px",
              backgroundColor: "white",
              borderRadius: "20px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 0.3s ease",
            }}
          >
            <img
              src={ll}
              alt="ll"
              style={{
                height: "100px",
                width: "100px",
                marginBottom: "10px",
              }}
            />
            <h2 style={{ fontSize: "1.2rem", color: "#333" }}>
              warangal
            </h2>
          </div>

          {/* --- Card 3 --- */}
          <div
            style={{
              height: "220px",
              width: "260px",
              backgroundColor: "white",
              borderRadius: "20px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 0.3s ease",
            }}
          >
            <img
              src={al}
              alt="al"
              style={{
                height: "100px",
                width: "100px",
                marginBottom: "10px",
              }}
            />
            <h2 style={{ fontSize: "1.2rem", color: "#333" }}>
              Office Hours<br/>
              8AM-6PM
            </h2>
             
          </div>
        </div>
      </div>
    </div>
  );
}
