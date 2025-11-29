import React from "react";
import { motion } from "framer-motion";
import home2 from "../images/home2.png"
import back from "../images/back.png"
import hen from "../images/hen.png"
import check from "../images/check.png"
import cc from "../images/cc.png"
import egg from "../images/egg.png"
import woman from "../images/woman.png"
import eggs from "../images/eggs.png"
import DEVANSHI from "../images/DEVANSHI.png"
export default function Home() {
  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Kranky:wght@400;700&display=swap');
        `}
      </style>

      <div
        style={{
          backgroundImage: `url(${home2})`,
          height: "85vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        
         
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ textAlign: "center", color: "white" }}
        >
          <h1 style={{ fontFamily: "'Kranky", fontSize: "4rem",color:"white" }}>
            Poultry Farming
          </h1>
          <p style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "'rey" }}>
            All of our chickens are grown by the Soanes family and their farming
            neighbours on farms in and around the Yorkshire Wolds.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="discover-btn"
            style={{
              backgroundColor: "#ff7f50",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              color: "white",
              fontSize: "1rem",
              fontFamily: "'Rey"
            }}
          >
            Discover More
          </motion.button>
        </motion.div>

      </div>

      <div  style={{backgroundColor:"#e6ebea",
            backgroundImage: `url(${back})`,
            
          height: "50vh",
          backgroundSize: "cover",
          display: "flex",
          borderRadius:"20px"


      }}>
         <div style={{marginLeft:"200px",fontFamily:"Kranky", color:"#043b15",fontSize: "1.9rem"}}>
        <h1>Quality,
          <br>
          </br> innovation and 
          <br></br>food safety.</h1>
          </div>

          <div style={{marginLeft:"100px",marginTop:"90px",fontSize:"1rm"}}>
  <p>At our poultry farm, we’re dedicated to delivering fresh, healthy,
    and naturally 
    raised poultry products.</p>
     <p>Every bird is nurtured in a clean and safe environment,  </p>
     <motion.button
            whileHover={{ scale: 1.05 }}
           
            style={{
              backgroundColor: "#eddb13",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              color: "black",
              fontSize: "1.3rem",
              fontFamily: "'Rey",
              marginLeft:"40px"
            }}
          >
            Discover More
          </motion.button>
       
          </div>

          
      </div>
      <div style={{display:"flex",justifyContent:"center",backgroundColor:"#e6ebea",
            backgroundImage: `url(${back})`,
            
          height: "60vh",
          backgroundSize: "cover",
          display: "flex",
          borderRadius:"20px",
         }}>


         <motion.div
            whileHover={{ scale: 1.05 
    }} style={{ boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",height:"400px",width:"340px",borderRadius:"20px"
          ,backgroundColor:"white", marginTop:"10px",marginLeft:"10px"}}>
        
        <img src={hen} style={{height:"100px",width:"100px",marginTop:"20px"}}/>
        <div style={{marginLeft:"20px"}}>
          <h1 style={{fontFamily:"Algerian",color:"brown"}}>Live poltry</h1>
         <p>We provide live poultry birds that are healthy, well-fed, and raised in a clean environment.
Our focus is on delivering strong and disease-free birds for both small and large farms.</p>
           
           </div>
            

      </motion.div>
      
             <motion.div
            whileHover={{ scale: 1.05 
    }}style={{ boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",height:"400px",width:"340px",borderRadius:"20px",backgroundColor:"white", marginTop:"10px",marginLeft:"10px"}}>
        
        <img src={egg} style={{height:"100px",width:"100px",marginTop:"20px"}}/>
        <div style={{marginLeft:"20px"}}>
          <h1 style={{fontFamily:"Algerian",color:"brown"}}>Fresh eggs</h1>
          <p>We produce farm-fresh eggs rich in nutrition and quality.
Every egg is carefully handled to ensure freshness, purity, and great taste.</p>
          </div>
           
           
            

        </motion.div>
               <motion.div
            whileHover={{ scale: 1.05 
    }} style={{ boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",height:"400px",width:"340px",borderRadius:"20px",backgroundColor:"white", marginTop:"10px",marginLeft:"10px"}}>
        
        <img src={check} style={{height:"150px",width:"100px", marginTop:"20",marginLeft:"10px"}}/>
        <div style={{marginLeft:"20px",}}>
          <h1 style={{fontFamily:"Algerian",color:"brown"}}>Chicks</h1>
        <p>

We provide high-quality, healthy chicks raised in a clean and caring environment.
Our commitment ensures strong growth, better yield, and long-term customer satisfaction.
</p>
         
          </div>
           
           
            

        </motion.div>

               <motion.div
            whileHover={{ scale: 1.05 
    }}div style={{ boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",height:"400px",width:"340px",borderRadius:"20px",backgroundColor:"white", marginTop:"10px",marginLeft:"10px"}}>
        
        <img src={cc} style={{height:"100px",width:"100px",marginTop:"20px"}}/>
        <div style={{marginLeft:"20px"}}>
          <h1 style={{fontFamily:"Algerian",color:"brown",}}> Chicken</h1>
          <p>Our chickens are raised in a clean, healthy, and natural environment.
We ensure the best care and nutrition to produce strong, disease-free birds.</p>
           </div>
            

        </motion.div> 



      
      </div>

      
               <motion.div
            
    style={{display:"flex"}}>
       <img src={eggs} style={{height:"400px",width:"600px",marginTop:"40px",marginLeft:"30px",borderRadius:"10px"}}/>
 <img src={woman} style={{marginLeft:"120px",borderRadius:"10px",marginTop:"10px"}} />

</motion.div>



 <div style={{display:"flex"}}>

<div style={{marginLeft:"200px",fontFamily:"Kranky", color:"#043b15",fontSize: "1.9rem"}}>
        <h1>we take
          <br>
          </br> care of your
          <br></br>health.</h1>
          </div>
  <div style={{marginLeft:"100px",marginTop:"90px",fontSize:"1rm"}}>
  <p>At our poultry farm, quality begins with the well-being of every bird.
We maintain hygienic environments,</p>
     <p>nutritious feed, and expert care
to ensure healthy and organic poultry products.
  </p>
  <p>Your family’s health is our top priority — from farm to table.</p>
     <motion.button
            whileHover={{ scale: 1.05 }}
           
            style={{
              backgroundColor: "#eddb13",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              color: "black",
              fontSize: "1.3rem",
              fontFamily: "'Rey",
              marginLeft:"40px"
            }}
          >
            Discover More
          </motion.button>
       
          </div>
        
</div>


<div style={{display:"flex",boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",borderRadius:"10px" }}>

  <div >
    <img src ={DEVANSHI}  style={{height:"400px", width:"400px",borderRadius:"500px",marginLeft:"200px",marginBottom:"30px"}}/>
  </div>
  <div style={{marginLeft:"200px",fontFamily:"Kranky", color:"#19421f",fontSize: "1.3rem"}}>
        <h1>Raising quality,
          <br>
          </br> building trust
          <br></br>and delivering health with every feather</h1>
          </div>
</div>
    </>
  );
}
