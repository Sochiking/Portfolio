import { useState } from "react";
import "./App.css";

import Navbar from "./assets/Component/Navbar";
import HeroSection from "./assets/Component/HeroSection";
import AboutSection from "./assets/Component/AboutSection";
import Portfolio from "./assets/Component/Portfolio";
import ContactSection from "./assets/Component/ContactSection";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <section id="home">
        <HeroSection />
      </section>
      <section id="about">
        <AboutSection />
      </section>
      <section id="portfolio">
        <Portfolio />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
    </>
  );
}

export default App;
