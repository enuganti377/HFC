
import vit from "../images/vit.png";
import Founder from "../images/Founder.png"



export default function About() {
  return (
    <>
     <div style={{backgroundColor:"orange",height:"60px",width:"auto",marginTop:"10px",borderRadius:"10px"}}>
     </div>

     <div style={{display:"flex",backgroundColor:"", justifyContent: "space-around",boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",marginRight:"50px",marginLeft:"50px",
      borderRadius:"20px",marginTop:"20px"
      }}>

      <div style={{marginTop:"30px" ,height:"500px",marginLeft:"90px",width:"700px",boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",textAlign:"start",borderRadius:"10px",paddingLeft:"10px" }}> 
       <h1 style={{fontFamily:"poppins",fontWeight:"600"}}>About our Farm</h1>
       <p style={{fontFamily:"open sans",fontWeight:"400"}}> At Devanshi Poultry Farms, we believe that quality and care begin right at the source.</p>
        <p style={{fontFamily:"open sans",fontWeight:"400"}}> Founded in 2026 by Enuganti Karthik, our farm was built with </p> 
        <p style={{fontFamily:"open sans",fontWeight:"400"}}> a simple vision — to provide fresh, healthy, and chemical-free poultry products to every household.</p>
        
        <p style={{fontFamily:"open sans",fontWeight:"400"}}> Nestled in nature’s calm surroundings, Devanshi Farms focuses on organic rearing practices,</p>
          <p style={{fontFamily:"open sans",fontWeight:"400"}} > ensuring that every bird is raised with proper nutrition, hygiene, and compassion.</p> 
         <p style={{fontFamily:"open sans",fontWeight:"400"}}> We follow sustainable methods that respect both the environment and animal welfare — because we believe good food starts with good care.</p>

     <p style={{fontFamily:"open sans",fontWeight:"400"}} >Our mission is to deliver farm-fresh eggs and poultry that are not just nutritious but also trustworthy and locally produced.</p>
     <p style={{fontFamily:"open sans",fontWeight:"400"}}>Whether it’s the purity of our feed, the cleanliness of our sheds, or the freshness</p>
     <p style={{fontFamily:"open sans",fontWeight:"400"}}> of our products — Devanshi Poultry Farms stands for excellence you can taste.</p>
      


      
      </div>
      <div style={{marginTop:"30px"}}>
         <img
  src={Founder}
  alt="founder"
  style={{
    height: "400px",
    width: "400px",          
    borderRadius: "50%",      
    objectFit: "cover",      
  
  }}
/>
<h2 style={{ marginTop: "20px", marginLeft:"130px", color: "black", fontFamily: "poppins" ,fontWeight:"600px"}}>
    Founder
  </h2>
  <h3 style={{ color: "#333", fontFamily: "serif" ,marginLeft:"100px"}}>Enuganti Karthik</h3>


      </div>

      
     </div>

      
    </>
  );
}
