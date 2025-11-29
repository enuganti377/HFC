
import { Link } from "react-router-dom";
import devanshi2 from "../images/devanshi2.png";

export default function Navbar() {
  return (
    <div style={{ 
                 position: "sticky",
                   top: 0, 
        zIndex: 1000,
        display: "flex",
        alignItems: "center", 
        justifyContent: "space-around", 
        background: "white",
        height: "95px",
        borderRadius: "10px", 
        boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",
        padding: "0 20px",
        justifyItems:"center" ,
        
        
   
    }}>
         <div style={{cursor:"hower"}}>
        <img src={devanshi2} alt="ny course" style={{height:"100px",width:"190px"}}/>
    </div>

    
   <div style={{display:"flex", gap:"30px",fontSize:"20px",paddingLeft:"250px"}}>
           <b> <Link to="/" style={{ textDecoration: "none", color: "black", }}>Home</Link></b>
            <b> <Link to="/products" style={{ textDecoration: "none", color: "black" }}>Products</Link></b>
                   <b> <Link to="/services" style={{ textDecoration: "none", color: "black" }}>Services</Link></b>
          <b><Link to="/about" style={{ textDecoration: "none", color: "black" }}>About</Link></b>
           <b> <Link to="/contact" style={{ textDecoration: "none", color: "black" }}>Contact</Link></b>
   
        </div>
    




    </div>

   


      
  );
}
