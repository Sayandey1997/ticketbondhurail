import React from "react";
import "../styles/headerSplit.css";

const HeaderSplit = () => {
  return (
    <section className="header-split">
      <video 
        src="/assets/train-passing.mp4" 
        autoPlay 
        loop 
        muted 
        className="header-full-video"
        poster="/assets/video-placeholder.jpg"
      />
      <div className="header-text-overlay">
        <h1>Welcome to TicketBondhu</h1>
        <p>Get your railway confirmed ticket quickly and hassle-free!</p>
         <a
    href="https://wa.me/9194752632073"
    target="_blank"
    rel="noopener noreferrer"
    className="book-now-btn"
  >
    Book Now
  </a>
      </div>
    </section>
  );
};

export default HeaderSplit;



