import React from "react";
import "../styles/cardsSection.css";

// Sample data. Replace with your real data or props
const cardsData = [
  {
    img: "/assets/bondhu.png",
    title: "Easy Tatkal Booking",
    desc: "Book Tatkal tickets instantly with just a few clicks.",
    btn: "Get in Touch",
  },
  {
    img: "/assets/bondhu.png",
    title: "Confirmed Tickets",
    desc: "Quickly secure your seat with our fast confirmation system.",
    btn: "Get in Touch",
  },
  {
    img: "/assets/train.jpg",
    title: "Special Quotas",
    desc: "Avail all quotas conveniently for any eligible category.",
    btn: "Get in Touch",
  },
  {
    img: "/assets/bondhu.png",
    title: "Special Quotas",
    desc: "Avail all quotas conveniently for any eligible category.",
    btn: "Get in Touch",
  },
 
  // Add more card objects as needed
];

const CardsSection = () => (
  <section className="cards-section">
    {cardsData.map((card, idx) => (
      <div className="info-card" key={idx}>
        <img src={card.img} alt={card.title} className="card-img" />
        <div className="card-content">
          <h3>{card.title}</h3>
          <p>{card.desc}</p>
          <button
            className="card-btn"
            onClick={() => window.location.href = "#contact"}
          >
            {card.btn}
          </button>
        </div>
      </div>
    ))}
  </section>
);

export default CardsSection;
