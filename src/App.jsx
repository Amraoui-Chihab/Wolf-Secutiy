import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import Body from "./Components/Body";

export default function App() {
  const [activeSection, setActiveSection] = useState("Home");

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <Body activeSection={activeSection} />
    </div>
  );
}
