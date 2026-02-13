import React, { useState, useEffect } from "react";
import contactlogo from "../assets/ContactLogo.png";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] overflow-hidden">

      {/* ---------- MOBILE VERSION (background image + overlay content) ---------- */}
      <div
        className="block lg:hidden w-full min-h-[calc(100vh-4rem)] bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: `url(${contactlogo})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>

        {/* Content */}
        <div className="relative z-10 px-6 py-10 space-y-6 text-white">
          {/* Titles with fade-in animation */}
          <h1 className={`text-3xl sm:text-4xl font-bold leading-tight transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
          }`}>
            Contactez-nous pour une Solution de Sécurité Personnalisée
          </h1>

          {/* --- Stats Cards (same as desktop) --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            {/* 24/7 */}
            <div className={`bg-slate-800/70 rounded-xl p-4 border border-slate-700 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                24/7
              </div>
              <h3 className="text-lg font-semibold mb-1">Disponibilité</h3>
              <p className="text-slate-300 text-xs">
                Notre équipe reste à votre écoute en permanence.
              </p>
            </div>

            {/* 100% */}
            <div className={`bg-slate-800/70 rounded-xl p-4 border border-slate-700 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                100%
              </div>
              <h3 className="text-lg font-semibold mb-1">Satisfaction</h3>
              <p className="text-slate-300 text-xs">
                Notre engagement pour votre tranquillité d'esprit.
              </p>
            </div>

            {/* 15min */}
            <div className={`bg-slate-800/70 rounded-xl p-4 border border-slate-700 col-span-1 sm:col-span-2 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                15min
              </div>
              <h3 className="text-lg font-semibold mb-1">Réponse</h3>
              <p className="text-slate-300 text-xs">
                Délai maximum pour traiter votre demande.
              </p>
            </div>
          </div>

          {/* --- Contact Buttons --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">

            <a
              href="tel:0784707152"
              className={`flex items-center gap-3 text-slate-100 bg-slate-800/60 p-3 rounded-lg transition-all duration-700 delay-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <div className="bg-emerald-500/10 p-2 rounded-lg">
                <Phone className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-base">0784707152</span>
            </a>

            <a
              href="mailto:Contacte@wolfsecurite.com"
              className={`flex items-center gap-3 text-slate-100 bg-slate-800/60 p-3 rounded-lg transition-all duration-700 delay-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <div className="bg-emerald-500/10 p-2 rounded-lg">
                <Mail className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-base">Contacte@wolfsecurite.com</span>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=14+place+Claudel,+78180+Montigny-le-Bretonneux,+France"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-3 text-slate-100 bg-slate-800/60 p-3 rounded-lg hover:bg-slate-700 transition-all duration-700 delay-800 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <div className="bg-emerald-500/10 p-2 rounded-lg">
                <MapPin className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-base">
                14 place Claudel, 78180 Montigny-le-Bretonneux, France
              </span>
            </a>

          </div>
        </div>
      </div>

      {/* ---------- DESKTOP VERSION ---------- */}
      <div className="hidden lg:grid grid-cols-[1fr_35%] w-full min-h-[calc(100vh-4rem)]">

        {/* Left Content */}
        <div className="flex flex-col justify-center px-16 space-y-4">
          <h1 className={`text-4xl font-bold leading-tight text-white transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            Contactez-nous pour une Solution de Sécurité Personnalisée
          </h1>

          {/* Same Stats Cards as Mobile */}
          <div className="grid grid-cols-2 gap-3">
            {/* 24/7 */}
            <div className={`bg-slate-800/70 p-4 rounded-xl border border-slate-700 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                24/7
              </div>
              <h3 className="text-lg font-semibold mb-1">Disponibilité</h3>
              <p className="text-slate-400 text-xs">
                Notre équipe reste à votre écoute en permanence.
              </p>
            </div>

            {/* 100% */}
            <div className={`bg-slate-800/70 p-4 rounded-xl border border-slate-700 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                100%
              </div>
              <h3 className="text-lg font-semibold mb-1">Satisfaction</h3>
              <p className="text-slate-400 text-xs">
                Notre engagement pour votre tranquillité d'esprit.
              </p>
            </div>

            {/* 15min */}
            <div className={`bg-slate-800/70 p-4 rounded-xl border border-slate-700 col-span-2 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                15min
              </div>
              <h3 className="text-lg font-semibold mb-1">Réponse</h3>
              <p className="text-slate-400 text-xs">
                Délai maximum pour traiter votre demande.
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-2 gap-2">

            <a
              href="tel:0784707152"
              className={`flex items-center gap-3 text-slate-300 bg-slate-800/50 p-3 rounded-lg transition-all duration-700 delay-600 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            >
              <div className="bg-emerald-500/10 p-2 rounded-lg">
                <Phone className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-base">0784707152</span>
            </a>

            <a
              href="mailto:Contacte@wolfsecurite.com"
              className={`flex items-center gap-3 text-slate-100 bg-slate-800/60 p-3 rounded-lg transition-all duration-700 delay-700 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            >
              <div className="bg-emerald-500/10 p-2 rounded-lg">
                <Mail className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-base">Contacte@wolfsecurite.com</span>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=14+place+Claudel,+78180+Montigny-le-Bretonneux,+France"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-3 text-slate-100 bg-slate-800/60 p-3 rounded-lg hover:bg-slate-700 transition-all duration-700 delay-800 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
            >
              <div className="bg-emerald-500/10 p-1 rounded-lg">
                <MapPin className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="text-base">
                14 place Claudel, 78180 Montigny-le-Bretonneux
              </span>
            </a>
          </div>
        </div>

        {/* Image Right */}
        <div className={`relative h-[calc(100vh-4rem)] transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
        }`}>
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900/20 to-gray-900/40 rounded-lg"></div>
          <img
            src={contactlogo}
            alt="Protection"
            className="w-full h-[calc(100vh-4rem)] object-auto rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}