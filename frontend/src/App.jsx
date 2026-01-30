import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Solutions from "./components/Solutions";
import UseCases from "./components/UseCases";
import About from "./components/About";
import Contact from "./components/Contact";
import Technology from "./components/Technology";
import Zyloens from "./components/Zyloens";
import Partners from "./components/Partners";
import Careers from "./components/Careers";
import Products from "./components/Products";
import QuickHighlights from "./components/QuickHighlights";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <QuickHighlights />
      <UseCases />
      <About />
      <Products />
      <Solutions />
      <Technology />
      <Zyloens />
      <Partners />
      <Careers />
      <Contact />
    </>
  );
}

export default App;
