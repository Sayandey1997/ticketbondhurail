import React from "react";
import { FaWhatsapp, FaPhone } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <h2>Contact Us</h2>
      <p>Have questions? We're here to help.</p>
      <div className="contact-methods">
        <a
          href="https://wa.me/9475263207"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <FaWhatsapp size={30} /> WhatsApp
        </a>
        <a href="tel:+919475263207" className="contact-link">
          <FaPhone size={30} /> +91 9475263207
        </a>
      </div>
    </section>
  );
};

export default Contact;
