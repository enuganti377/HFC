import uj from "../images/uj.png";
import sc from "../images/sc.png";
import rr from "../images/rr.png";
import cssr from "../images/cssr.png";

export default function Services() {
  return (
    <>
      <div
        style={{
          backgroundColor: "#f2faf8ff",
          backgroundImage: `url(${uj})`,
          height: "100vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          borderRadius: "20px",
          paddingTop: "50px",
        }}
      >
        {/* --- Services Title --- */}
        <h1
          style={{
            fontSize: "40px",
            fontWeight: "bold",
            color: "#333",
            marginBottom: "40px",
            textShadow: "1px 1px 3px rgba(0,0,0,0.2)",
          }}
        >
          Services
        </h1>

        {/* --- Service Cards Section --- */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-evenly",
            alignItems: "center",
            width: "100%",
            gap: "40px",
            flexWrap: "wrap",
          }}
        >
          {/* --- Card 1 --- */}
          <div
            style={{
              height: "400px",
              width: "350px",
              backgroundColor: "white",
              borderRadius: "30px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              transition: "transform 0.3s ease",
              marginLeft:"100px"
            }}
          >
            <img
              src={sc}
              alt="Service"
              style={{
                height: "150px",
                width: "150px",
                marginLeft: "100px",
                marginTop: "20px",
              }}
            />
            <div style={{ marginLeft: "20px", textAlign: "center" }}>
              <h2>Delivery</h2>
              <p>Fresh poultry, delivered fast!</p>
              <p>Farm-fresh poultry at your doorstep.</p>
              <p>Speed you trust, freshness you taste.</p>
              <p>Quick. Fresh. Reliable — that’s Devanshi delivery.</p>
            </div>
          </div>

          {/* --- Card 2 --- */}
          <div
            style={{
              height: "400px",
              width: "350px",
              backgroundColor: "white",
              borderRadius: "30px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              transition: "transform 0.3s ease",
              
            }}
          >
            <img
              src={rr}
              alt="Service"
              style={{
                height: "150px",
                width: "150px",
                marginLeft: "100px",
                marginTop: "20px",
              }}
            />
            <div style={{ marginLeft: "20px", textAlign: "center" }}>
              <h2>Wholesale</h2>
              <p>Supplying poultry in bulk with trusted quality.</p>
              <p>Affordable pricing for every partner.</p>
              <p>Consistency and care in every order.</p>
              <p>Devanshi Poultry — your reliable supplier.</p>
            </div>
          </div>

          {/* --- Card 3 --- */}
          <div
            style={{
              height: "400px",
              width: "350px",
              backgroundColor: "white",
              borderRadius: "30px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              transition: "transform 0.3s ease",
              marginRight:"100px"
            }}
          >
            <img
              src={cssr}
              alt="Service"
              style={{
                height: "150px",
                width: "150px",
                marginLeft: "100px",
                marginTop: "20px",
              }}
            />
            <div style={{ marginLeft: "20px", textAlign: "center" }}>
              <h2>Customer Care</h2>
              <p>We take care of your needs 24/7.</p>
              <p>Friendly support, quick response.</p>
              <p>Your satisfaction is our top priority.</p>
              <p>Devanshi Poultry — always here for you.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
