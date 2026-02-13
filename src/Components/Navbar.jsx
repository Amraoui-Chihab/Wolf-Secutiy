import React, { useState } from "react";
import logo from "../assets/logo.jpeg"; // adjust path if needed

export default function Navbar({ activeSection, setActiveSection }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = ["Home", "Services", "Events", "Protection", "Agents", "Engagement", "Contact"];

  const handleNavClick = (item) => {
    setActiveSection(item);
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-slate-950/95 backdrop-blur-sm z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex items-center">
            <img 
  src={logo} 
  alt="Wolf Sécurité Logo" 
  className="w-12 h-12 object-contain rounded-full"
/>

            <span className="ml-3 text-xl font-bold">
              WOLF<br />SÉCURITÉ
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
                {navItems.map((item) => (
  <button
    key={item}
    onClick={() => handleNavClick(item)}
    className={`transition-colors duration-200 cursor-pointer ${
      activeSection === item
        ? "text-green-500 border-b-2 border-green-500"
        : "text-gray-300 hover:text-white"
    }`}
  >
    {item}
  </button>
))}

          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
  <button
    key={item}
    onClick={() => handleNavClick(item)}
    className={`block w-full text-left transition-colors duration-200 cursor-pointer ${
      activeSection === item
        ? "text-green-500 font-semibold"
        : "text-gray-300 hover:text-white"
    }`}
  >
    {item}
  </button>
))}

          </div>
        </div>
      )}
    </nav>
  );
}
