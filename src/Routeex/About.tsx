import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about">
      <div className="about-overlay">
        <div className="about-content">
          <h2 style={{color:'yellow',fontFamily:'cursive'}}>About Us</h2>
          <p style={{color:'red'}}>
            We are a dedicated team of doctors, our mission is to provide
            best healthcare to our patients. We are available 24/7.
          </p>

          <p style={{color:'red'}}>
            With experienced mentors and industry-driven programs, we ensure
            that our students stay ahead in a competitive world.
          </p>

          <ul>
            <li>✔ Experienced Doctors</li>
            <li>✔ Best nursing staffs</li>
            <li>✔ Health care services</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
