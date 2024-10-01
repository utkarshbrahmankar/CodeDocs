/* eslint-disable no-unused-vars */
import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Home from "./Home";
// import Colab from "./Colab";
import Tutorial from "./Tutorial";
import Features  from "./Features";
import Meet from "./Meet";

function Hero() {
  return (
    <div>
      <Navbar />
      <Home/>
      <Features/>
      <Tutorial/>
      <Footer />
      <Meet/>
      
    </div>
  );
}

export default Hero;



