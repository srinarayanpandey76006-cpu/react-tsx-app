import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 style={{backgroundColor:'red'}}>Welcome to Our Website</h1>
        <p style={{fontStyle:'italic'}}>
          We are a dedicated team of experienced doctors committed to the
          service and well-being of humanity.
        </p>
        <button className="hero-btn">Get Started</button>
      </div>
    </section>
  );
};

export default Hero;
