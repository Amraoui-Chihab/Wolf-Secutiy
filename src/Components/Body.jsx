import React from "react";
import Home from "../Sections/Home";
import Services from "../Sections/Services";
import Events from "../Sections/Events";
import SecurityFeatures from "../Sections/Security";
import Agents from "../Sections/Agents";
import Engagement from "../Sections/Engagement";
import Contact from "../Sections/Contact";

export default function Body({ activeSection }) {
  return (
      <div className="pt-16 min-h-[calc(100vh-4rem)]">
      {activeSection === "Home" && <Home />}
      {activeSection === "Services" && <Services />}
       {activeSection === "Events" && <Events />}
       {activeSection === "Protection" && <SecurityFeatures />}
        {activeSection === "Agents" && <Agents />}
          {activeSection === "Engagement" && <Engagement/>}
          {activeSection === "Contact" && <Contact/>}
    </div>
  );
}
