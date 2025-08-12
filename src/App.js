import React from "react";
import Header from "./components/Header";
import HeaderSplit from "./components/HeaderSplit";
import HeroSection from "./components/HeroSection";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import CardsSection from "./components/CardsSection";
import AnimatedCounter from "./components/AnimatedCounter";

import Footer from "./components/Footer";
import "./styles/global.css";

function App() {
  return (
    <>
      <Header />
      <HeaderSplit />
      <HeroSection />
      <Features />
      <CardsSection />
      <AnimatedCounter />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
