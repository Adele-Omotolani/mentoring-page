import React from "react";
import "./App.css"
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import NextSec from "./Components/NextSec";
import ThirdSec from "./Components/ThirdSec";

const App: React.FC = () => {
  return (
    <div className="whole">
      <Header/>
      <Hero/>
      <NextSec/>
      <ThirdSec/>
    </div>
  );
}

export default App
