import React, { useState, useEffect } from "react";
import homelogo from "../assets/homelogo.png";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-full h-[calc(100vh-4rem)] overflow-hidden">

      {/* MOBILE VERSION */}
      <div
        className="block lg:hidden w-full h-[calc(100vh-4rem)] bg-cover bg-center relative"
        style={{ backgroundImage: `url(${homelogo})` }}
      >
        {/* overlay */}
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity duration-1000 
            ${isVisible ? "opacity-100" : "opacity-0"}
          `}
        ></div>

        {/* Mobile Text */}
        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-10 text-white">

          {/* TITLE */}
          <h1
            className={`text-3xl sm:text-4xl font-bold mb-6 transition-all duration-1000 
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
            `}
          >
            WOLF SÉCURITÉ :
            <br />
            Votre Partenaire de Confiance en Sécurité
          </h1>

          {/* TEXT 1 */}
          <p
            className={`text-base sm:text-lg mb-4 transition-all duration-1000 delay-200 
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
            `}
          >
            Protection sur mesure pour chantiers, événements, bureaux et entrepôts.
            Nos agents qualifiés veillent sur vos biens 24h/24 et 7j/7.
          </p>

          {/* TEXT 2 */}
          <p
            className={`text-sm sm:text-base italic text-gray-200 transition-all duration-1000 delay-400 
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
            `}
          >
            Notre engagement : professionnalisme, discrétion et réactivité pour votre tranquillité absolue.
          </p>

        </div>
      </div>

      {/* DESKTOP VERSION */}
      <div className="hidden lg:grid grid-cols-[1fr_35%] w-full h-[calc(100vh-4rem)] gap-0">

        {/* LEFT TEXT */}
        <div className="flex flex-col justify-center px-16">

          <h1
            className={`text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight transition-all duration-1000
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
            `}
          >
            WOLF SÉCURITÉ :
            <br />
            Votre Partenaire de Confiance en Sécurité
          </h1>

          <p
            className={`text-gray-300 text-xl mb-6 transition-all duration-1000 delay-200 
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
            `}
          >
            Protection sur mesure pour chantiers, événements, bureaux et entrepôts.
            Nos agents qualifiés veillent sur vos biens 24h/24 et 7j/7.
          </p>

          <p
            className={`text-gray-400 text-lg italic transition-all duration-1000 delay-400
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
            `}
          >
            Notre engagement : professionnalisme, discrétion et réactivité pour votre tranquillité absolue.
          </p>

        </div>

        {/* RIGHT IMAGE */}
        <div
          className={`relative h-[calc(100vh-4rem)] transition-all duration-1000 delay-300
            ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}
          `}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900/20 to-gray-900/40 rounded-lg"></div>

          <img
            src={homelogo}
            alt="Protection de chantier"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

      </div>
    </div>
  );
}
