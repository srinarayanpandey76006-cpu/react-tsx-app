import React from "react";
import "./Service.css";

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const services: ServiceItem[] = [
  {
    id: 1,
    title: "nursing",
    description: "best rated nursing institutes",
    icon: "🎓",
  },
  {
    id: 2,
    title: "many services",
    description:
      "Expert mentorship and guidance to help you choose the right career path.",
    icon: "🧭",
  },
  {
    id: 3,
    title: "elder care",
    description:
      "Resume building, interview preparation, and placement assistance.",
    icon: "💼",
  },
  {
    id: 4,
    title: "patient",
    description: "we care them like family",
    icon: "💻",
  },
];

const Service = () => {
  return (
    <section className="service">
      <div className="service-overlay">
        <div className="service-container">
          <h2 className="service-title">Our Services</h2>
          <p className="service-subtitle">
            We provide quality services to help you grow and succeed.
          </p>

          <div className="service-grid">
            {services.map((item) => (
              <div className="service-card" key={item.id}>
                <div className="service-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
