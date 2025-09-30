import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import HeroSection from "./assets/Component/HeroSection";
import AboutSection from "./assets/Component/AboutSection";
import Portfolio from "./assets/Component/Portfolio";
import ContactSection from "./assets/Component/ContactSection";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
    
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HeroSection />} />
          <Route path="/about" element={<AboutSection />} />

          <Route path="/portfolio" element={<Portfolio />} />

          <Route path="/Contact" element={<ContactSection />} />
        </Routes>
        <HeroSection />
        <AboutSection />
        <Portfolio />
        <ContactSection />
      </BrowserRouter>
    </>
  );
}

export default App;
