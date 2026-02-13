import React, { useEffect, useState } from "react";
import ServicesLogo from "../assets/serviceslogo.png";

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center">

      {/* MOBILE BACKGROUND IMAGE */}
      <div
        className="
          block lg:hidden w-full h-[90vh] 
          bg-cover bg-center bg-no-repeat 
          relative
        "
        style={{ backgroundImage: `url(${ServicesLogo})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Mobile Text Over BG */}
        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-10">

          {/* Mobile Title */}
          <h1
            className={`
              text-3xl sm:text-4xl font-bold text-white mb-6 transition-all duration-1000
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
            `}
          >
            Nos Services
            <br />
            De Protection Des Chantiers
          </h1>

          <div className="space-y-6 text-white">

            {/* Mobile Item 1 */}
            <div
              className={`flex items-center gap-2 transition-all duration-1000 delay-200
                ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}
              `}
            >
              <div className="bg-green-700 p-3 rounded-lg">
                <span className="text-2xl">🛡️</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold">Surveillance & Contrôle d'accès</h3>
                
              </div>
            </div>

            {/* Mobile Item 2 */}
            <div
              className={`flex items-center gap-2 transition-all duration-1000 delay-300
                ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}
              `}
            >
              <div className="bg-green-700 p-3 rounded-lg">
                <span className="text-2xl">🔒</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold">Prévention des vols</h3>
                
              </div>
            </div>

            {/* Mobile Item 3 */}
            <div
              className={`flex items-center gap-2 transition-all duration-1000 delay-400
                ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}
              `}
            >
              <div className="bg-green-700 p-3 rounded-lg">
                <span className="text-2xl">🚓</span>
              </div>
              
                <h3 className="text-2xl font-semibold">Rondes dissuasives</h3>
                
              
            </div>

          </div>
        </div>
      </div>

      {/* DESKTOP VERSION */}
      <div className="hidden lg:grid grid-cols-2 w-full gap-0">

        {/* Left Image */}
        <div
          className={`
            relative h-[85vh] transition-all duration-1000
            ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}
          `}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900/20 to-gray-900/40 rounded-lg"></div>
          <img
            src={ServicesLogo}
            alt="Protection de chantier"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center px-16">

          {/* Desktop Title */}
          <h1
            className={`
              text-5xl font-bold text-white mb-8 leading-tight transition-all duration-1000
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
            `}
          >
            Nos Services
            <br />
            De Protection Des Chantiers
          </h1>

          <div className="space-y-8 text-white">

            {/* Desktop Item 1 */}
            <div
              className={`flex items-start gap-4 transition-all duration-1000 delay-200
                ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}
              `}
            >
              <div className="bg-green-700 p-3 rounded-lg">
                <span className="text-2xl">🛡️</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold">SURVEILLANCE & CONTRÔLE D’ACCÈS</h3>
                <p className="text-gray-300 text-lg">
                  Filtrage strict de toutes les entrées pour sécuriser votre site.
                </p>
              </div>
            </div>

            {/* Desktop Item 2 */}
            <div
              className={`flex items-start gap-4 transition-all duration-1000 delay-300
                ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}
              `}
            >
              <div className="bg-green-700 p-3 rounded-lg">
                <span className="text-2xl">🔒</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold">PRÉVENTION DES VOLS</h3>
                <p className="text-gray-300 text-lg">
                  Réduction de 85% des incidents sur les chantiers protégés.
                </p>
              </div>
            </div>

            {/* Desktop Item 3 */}
            <div
              className={`flex items-start gap-4 transition-all duration-1000 delay-400
                ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}
              `}
            >
              <div className="bg-green-700 p-3 rounded-lg">
                <span className="text-2xl">🚓</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold">RONDES DISSUASIVES</h3>
                <p className="text-gray-300 text-lg">
                  Patrouilles régulières pour une sécurité totale.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
