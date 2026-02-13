import React, { useState, useEffect } from "react";
// Importation des icônes Lucide pour améliorer la lisibilité des SVG génériques
import { Key, Minimize2, ShieldAlert, Zap } from 'lucide-react';

export default function SecurityFeatures() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    // CONTENEUR RACINE
    // 1. Sur mobile/tablette (< lg), on utilise min-h pour permettre le scroll si le contenu est long, et py-12 pour l'espace.
    // 2. Sur desktop (lg+), on utilise h-[calc(100vh-4rem)] pour forcer la pleine hauteur et centrer le contenu verticalement.
    <div className="
      min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 
      lg:h-[calc(100vh-4rem)] lg:py-0 lg:flex lg:flex-col lg:items-center lg:justify-center 
      
    ">

      {/* Title */}
      <h1
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center mb-12 lg:mb-20 transition-all duration-1000
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}`}
      >
        Protection des Bureaux et Entrepôts : La Sécurité au Quotidien
      </h1>

      {/* ---------------------------------- MOBILE FEATURES (Block < lg) ---------------------------------- */}
      <div className="block lg:hidden space-y-8 mt-10 px-6">

        {/* Feature 1: CONTRÔLE D'ACCÈS */}
        <div
          className={`flex items-start gap-4 transition-all duration-700 delay-300
          ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
        >
          <div className="w-14 h-14 bg-green-700 flex items-center justify-center rounded-full">
            <Key className="w-6 h-6 text-white" /> {/* Remplacé l'emoji par icône Lucide */}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1">CONTRÔLE D'ACCÈS</h3>
            <p className="text-gray-300 text-sm">
              Vérification des identités et gestion des autorisations.
            </p>
          </div>
        </div>

        {/* Feature 2: SOLUTIONS SUR MESURE */}
        <div
          className={`flex items-start gap-4 transition-all duration-700 delay-400
          ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
        >
          <div className="w-14 h-14 bg-green-700 flex items-center justify-center rounded-full">
            <Minimize2 className="w-6 h-6 text-white" /> {/* Remplacé l'emoji par icône Lucide */}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1">SOLUTIONS SUR MESURE</h3>
            <p className="text-gray-300 text-sm">
              Dispositifs adaptés à la configuration unique de vos locaux.
            </p>
          </div>
        </div>

        {/* Feature 3: DISSUASION */}
        <div
          className={`flex items-start gap-4 transition-all duration-700 delay-500
          ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
        >
          <div className="w-14 h-14 bg-green-700 flex items-center justify-center rounded-full">
            <ShieldAlert className="w-6 h-6 text-white" /> {/* Remplacé l'emoji par icône Lucide */}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1">DISSUASION</h3>
            <p className="text-gray-300 text-sm">
              Réduction des tentatives d'intrusion de 90%.
            </p>
          </div>
        </div>

        {/* Feature 4: INTERVENTION RAPIDE */}
        <div
          className={`flex items-start gap-4 transition-all duration-700 delay-600
          ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
        >
          <div className="w-14 h-14 bg-green-700 flex items-center justify-center rounded-full">
            <Zap className="w-6 h-6 text-white" /> {/* Remplacé l'emoji par icône Lucide */}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-1">INTERVENTION RAPIDE</h3>
            <p className="text-gray-300 text-sm">
              Temps de réponse moyen inférieur à 5 minutes.
            </p>
          </div>
        </div>

      </div>

      {/* ---------------------------------- DESKTOP VERSION (Hidden < lg) ---------------------------------- */}
      <div className="hidden lg:grid lg:grid-cols-3 lg:gap-8 xl:gap-12 items-center w-full">

        {/* Left Features */}
        <div
          className={`space-y-16 text-right transition-all duration-1000 delay-300
          ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
        >
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">CONTRÔLE D'ACCÈS</h3>
            <p className="text-gray-300">Vérification des identités et gestion des autorisations.</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-2">SOLUTIONS SUR MESURE</h3>
            <p className="text-gray-300">Dispositifs adaptés à vos locaux.</p>
          </div>
        </div>

        {/* Center Circle Animation */}
        <div
          className={`relative w-80 h-80 mx-auto transition-all duration-1000 delay-500
          ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
        >
          
          {/* Outer Circle with segments effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-600 to-green-800 shadow-2xl overflow-hidden">
            {/* Segment lines */}
            <div className="absolute inset-0">
              {/* Ces lignes pourraient être simplifiées en utilisant des utilitaires Tailwind plus modernes ou un SVG, mais je les laisse pour ne pas altérer le design existant */}
              <div className="absolute top-1/2 left-1/2 w-1 h-full bg-gray-900 origin-center -translate-x-1/2 -translate-y-1/2 rotate-45"></div>
              <div className="absolute top-1/2 left-1/2 w-1 h-full bg-gray-900 origin-center -translate-x-1/2 -translate-y-1/2 -rotate-45"></div>
              <div className="absolute top-1/2 left-1/2 w-full h-1 bg-gray-900 origin-center -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute top-1/2 left-1/2 h-full w-1 bg-gray-900 origin-center -translate-x-1/2 -translate-y-1/2"></div>
            </div>

            {/* Inner Dark Circle */}
            <div className="absolute inset-12 lg:inset-14 xl:inset-16 rounded-full bg-gray-900 shadow-inner"></div>
            
            {/* Icons positioned around the circle (Remplacés par Lucide pour la cohérence) */}
            
            {/* Top Icon: CONTROL (Key/Lock) */}
            <div className="absolute top-4 lg:top-5 xl:top-6 left-1/2 -translate-x-1/2 bg-green-700 p-2 rounded-lg shadow-lg">
              <Key className="w-6 h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-white" />
            </div>

            {/* Right Icon: DISSUASION (Shield) */}
            <div className="absolute top-1/2 right-4 lg:right-5 xl:right-6 -translate-y-1/2 bg-green-700 p-2 rounded-lg shadow-lg">
              <ShieldAlert className="w-6 h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-white" />
            </div>

            {/* Bottom Icon: INTERVENTION RAPIDE (Zap/Flash) */}
            <div className="absolute bottom-4 lg:bottom-5 xl:bottom-6 left-1/2 -translate-x-1/2 bg-green-700 p-2 rounded-lg shadow-lg">
              <Zap className="w-6 h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-white" />
            </div>

            {/* Left Icon: SOLUTIONS SUR MESURE (Settings/Customize) - Remplacé par une icône de configuration */}
            <div className="absolute top-1/2 left-4 lg:left-5 xl:left-6 -translate-y-1/2 bg-green-700 p-2 rounded-lg shadow-lg">
              <Minimize2 className="w-6 h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-white" />
            </div>

          </div>
          
        </div>

        {/* Right Features */}
        <div
          className={`space-y-16 transition-all duration-1000 delay-700
          ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
        >
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">DISSUASION</h3>
            <p className="text-gray-300">Réduction des tentatives d'intrusion.</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-3">INTERVENTION RAPIDE</h3>
            <p className="text-gray-300">Réponse en moins de 5 minutes.</p>
          </div>
        </div>

      </div>

    </div>
  );
}