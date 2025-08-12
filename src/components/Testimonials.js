// import React from "react";

// const testimonialsData = [
//   {
//     name: "Arjun Dutta",
//     feedback: "Booked my Tatkal ticket instantly! So easy and fast.",
//   },
//   {
//     name: "Priya Sen",
//     feedback: "Highly recommend TicketBondhuRail for reliable train booking.",
//   },
//   {
//     name: "Rohit Das",
//     feedback:
//       "Fantastic support and smooth process. No more last-minute ticket stress!",
//   },
// ];

// const Testimonials = () => {
//   return (
//     <section className="testimonials">
//       <h2>What Our Users Say</h2>
//       <div className="testimonials-list">
//         {testimonialsData.map(({ name, feedback }, index) => (
//           <div key={index} className="testimonial-card">
//             <p>"{feedback}"</p>
//             <h4>- {name}</h4>
//           </div>
//         ))}
//       </div>
//       <p className="user-count">Trusted by 1000+ users in West Bengal</p>
//     </section>
//   );
// };

// export default Testimonials;

import React from "react";
import "../styles/testimonials.css"; // Ensure you have this CSS file

const testimonialsData = [
  {
    name: "Arjun Dutta",
    feedback: "Booked my Tatkal ticket instantly! So easy and fast.",
    img: "/assets/person1.jpg",
  },
  {
    name: "Priya Sen",
    feedback: "Highly recommend TicketBondhuRail for reliable train booking.",
    img: "/assets/person2.jpg",
  },
  {
    name: "Rohit Das",
    feedback:
      "Fantastic support and smooth process. No more last-minute ticket stress!",
    img: "/assets/logo.png",
  },
];

const Testimonials = () => (
  <section className="testimonials">
    <h2>What Our Users Say</h2>
    <div className="testimonials-list">
      {testimonialsData.map(({ name, feedback, img }, index) => (
        <div key={index} className="testimonial-card">
          <img
            src={img}
            alt={name}
            className="testimonial-img"
          />
          <p>"{feedback}"</p>
          <h4>- {name}</h4>
        </div>
      ))}
    </div>
    <p className="user-count">Trusted by 1000+ users in West Bengal</p>
  </section>
);

export default Testimonials;

