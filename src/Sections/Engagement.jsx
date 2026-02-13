import React, { useState, useEffect } from "react";
import EngagementLogo from "../assets/logo.jpeg";

export default function Engagement() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full">

      {/* MOBILE VERSION */}
      <div
        className="block lg:hidden w-full min-h-[calc(100vh-4rem)] bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: `url(${EngagementLogo})` }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Mobile Cards */}
        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-8 py-8">
          <div className="space-y-3 sm:space-y-4">
            {/* PROFESSIONNALISME */}
            <div className={`bg-gradient-to-r from-green-700 to-green-600 rounded-lg p-4 sm:p-5 shadow-xl transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 uppercase">
                Professionnalisme
              </h3>
              <p className="text-white text-xs sm:text-sm leading-snug">
                Nous appliquons des protocoles stricts et éprouvés. Notre méthodologie garantit une sécurité sans faille.
              </p>
            </div>

            {/* DISCRÉTION */}
            <div className={`bg-gradient-to-r from-green-700 to-green-600 rounded-lg p-4 sm:p-5 shadow-xl transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 uppercase">
                Discrétion
              </h3>
              <p className="text-white text-xs sm:text-sm leading-snug">
                Nos agents assurent une présence rassurante sans perturber vos activités. La sécurité efficace est celle qu'on remarque peu.
              </p>
            </div>

            {/* RÉACTIVITÉ */}
            <div className={`bg-gradient-to-r from-green-700 to-green-600 rounded-lg p-4 sm:p-5 shadow-xl transition-all duration-700 delay-600 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 uppercase">
                Réactivité
              </h3>
              <p className="text-white text-xs sm:text-sm leading-snug">
                Notre équipe intervient promptement à chaque sollicitation. Votre urgence devient immédiatement la nôtre.
              </p>
            </div>

            {/* SUR MESURE */}
            <div className={`bg-gradient-to-r from-green-700 to-green-600 rounded-lg p-4 sm:p-5 shadow-xl transition-all duration-700 delay-800 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 uppercase">
                Sur Mesure
              </h3>
              <p className="text-white text-xs sm:text-sm leading-snug">
                Chaque client bénéficie d'une solution unique. Nous adaptons nos services à vos besoins spécifiques.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP VERSION */}
      <div className="hidden lg:flex w-full h-[calc(100vh-4rem)] gap-4">
        {/* Left Content */}
        <div className="flex flex-col px-6 sm:px-10 lg:px-16 h-[calc(100vh-4rem)] flex-1">
          {/* Title */}
          <h3 className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 leading-snug transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
          }`}>
            Engagement Qualité : Nos Valeurs
          </h3>

          {/* Cards Container */}
          <div className="flex flex-col flex-1 justify-between gap-1">
            {/* PROFESSIONNALISME */}
            <div className={`bg-gradient-to-r from-green-700 to-green-600 rounded-lg p-4 shadow-xl flex-1 flex flex-col transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 uppercase">
                Professionnalisme
              </h3>
              <p className="text-white text-sm sm:text-base leading-snug flex-1">
                Nous appliquons des protocoles stricts et éprouvés. Notre méthodologie garantit une sécurité sans faille.
              </p>
            </div>

            {/* DISCRÉTION */}
            <div className={`bg-gradient-to-r from-green-700 to-green-600 rounded-lg p-4 shadow-xl flex-1 flex flex-col transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 uppercase">
                Discrétion
              </h3>
              <p className="text-white text-sm sm:text-base leading-snug flex-1">
                Nos agents assurent une présence rassurante sans perturber vos activités. La sécurité efficace est celle qu'on remarque peu.
              </p>
            </div>

            {/* RÉACTIVITÉ */}
            <div className={`bg-gradient-to-r from-green-700 to-green-600 rounded-lg p-4 shadow-xl flex-1 flex flex-col transition-all duration-700 delay-600 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 uppercase">
                Réactivité
              </h3>
              <p className="text-white text-sm sm:text-base leading-snug flex-1">
                Notre équipe intervient promptement à chaque sollicitation. Votre urgence devient immédiatement la nôtre.
              </p>
            </div>

            {/* SUR MESURE */}
            <div className={`bg-gradient-to-r from-green-700 to-green-600 rounded-lg p-4 shadow-xl flex-1 flex flex-col transition-all duration-700 delay-800 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 uppercase">
                Sur Mesure
              </h3>
              <p className="text-white text-sm sm:text-base leading-snug flex-1">
                Chaque client bénéficie d'une solution unique. Nous adaptons nos services à vos besoins spécifiques.
              </p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className={`relative h-full transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
        }`}>
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900/20 to-gray-900/40 rounded-lg"></div>
          <img
            src={EngagementLogo}
            alt="Protection"
            className="w-full h-full object-auto rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}