import React from "react";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="hero">
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Book Tatkal & Confirm Tickets Online with TicketBondhuRail
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        Your trusted friend for hassle-free train ticket booking in West Bengal.
      </motion.p>
      <motion.a
        href="#contact"
        className="cta-button"
        whileHover={{ scale: 1.1 }}
      >
        Book Now
      </motion.a>
    </section>
  );
};

export default HeroSection;
