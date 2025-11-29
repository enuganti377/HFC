import { Routes, Route, Link } from "react-router-dom";
import About from "./assets/pages/About";
import Home from "./assets/pages/Home";
import Contact from "./assets/pages/Contact";
import Navbar from "./assets/compents/Navbar";
import Products from "./assets/pages/Products";
import Services from "./assets/pages/Services";
import Feedback from "./assets/pages/Feedback";
import Gallery from "./assets/pages/Gallery";
import Buy from "./assets/pages/Buy";
import Payment from "./assets/pages/Payment";

function App() {
  return (
    <>
  <Navbar/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} /> 
        <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products/>} />
          <Route path="/services" element={<Services />} />
          <Route path="/feedback" element={<Feedback/>} />
            <Route path="/gallery" element={<Gallery/>} />
              <Route path="/buy" element={<Buy/>} />
                 <Route path="/payment" element={<Payment/>} />


       
      </Routes>
    </>
  );
}

export default App;