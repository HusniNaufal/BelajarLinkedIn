import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import FeaturesSection from "./components/FeaturesSection";
import TestimonialSection from "./components/TestimonialSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-white font-sans">
      <Header />
      <main>
        <HeroSection id="home" />
        <FeaturesSection id="Classes" />
        <TestimonialSection id="About" />
      </main>
      <Footer id="contact" />
    </div>
  );
}

export default App;
