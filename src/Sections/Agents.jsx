import React, { useState, useEffect } from 'react';
import { Star, Award, RefreshCw, Headphones } from 'lucide-react';

export default function Agents() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Définition de la hauteur totale disponible (100vh - hauteur du header 4rem)
  const bodyHeightClass = 'h-[calc(100vh-4rem)]';

  // Calcul des pourcentages de cette hauteur pour les enfants (20% et 80%)
  // 20% de (100vh - 4rem) pour le titre
  const titleHeightClass = 'h-[calc((100vh-4rem)*0.2)]'; 
  // 80% de (100vh - 4rem) pour la pyramide
  const pyramidHeightClass = 'h-[calc((100vh-4rem)*0.8)]'; 

  return (
    // Le conteneur racine doit avoir un padding vertical minimal ou nul sur desktop
    // pour que les calculs en VH (Viewport Height) fonctionnent sans chevauchement.
    // J'enlève le py-8/12 ici et je laisse l'espace nécessaire géré par les classes de hauteur
    // ou par les composants mobiles. J'ajoute une classe de fond pour le style.
    <div className="w-full max-h-screen flex flex-col items-center justify-start ">
      
      {/* 💻 Desktop Layout - Prend la hauteur calculée (100vh - 4rem) */}
      <div className={`hidden md:flex flex-col items-center justify-start w-full px-8 ${bodyHeightClass}`}>

        {/* Title - Occupe 20% de la hauteur disponible */}
        {/* On retire le 'py-4' ici pour laisser la hauteur strictement gérée par la classe titleHeightClass */}
        <div className={`flex flex-col items-center justify-center w-full ${titleHeightClass}`}>
            <h1
                className={`text-4xl lg:text-5xl font-bold text-white text-center leading-tight transition-all duration-1000 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
                }`}
            >
                Nos Agents: Qualification et Professionnalisme
            </h1>
        </div>
        
        {/* SVG Pyramid - Occupe 80% de la hauteur disponible */}
        <div
            className={`w-full max-w-5xl ${pyramidHeightClass} flex items-center justify-center transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 scale-115" : "opacity-0 scale-90"
            }`}
        >
            <svg 
                viewBox="0 0 1000 600" 
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Define gradients (omitted for brevity) */}
                <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{ stopColor: '#ca8a04', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#a16207', stopOpacity: 1 }} />
                    </linearGradient>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{ stopColor: '#16a34a', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#15803d', stopOpacity: 1 }} />
                    </linearGradient>
                    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{ stopColor: '#15803d', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#166534', stopOpacity: 1 }} />
                    </linearGradient>
                    <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{ stopColor: '#166534', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#14532d', stopOpacity: 1 }} />
                    </linearGradient>
                </defs>

                {/* Level 1 - Top (Excellence) */}
                <g className={`transition-all duration-700 delay-500 hover:opacity-90 cursor-pointer`}
                    style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(-80px)', transition: 'all 0.7s ease-out 0.5s' }}>
                    <polygon
                        points="320,60 280,160 360,160"
                        fill="url(#grad1)" stroke="#334155" strokeWidth="3"
                    />
                    <circle cx="320" cy="120" r="16" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
                    <foreignObject x="303" y="104" width="32" height="32">
                        <div className="flex items-center justify-center w-full h-full"> <Star className="w-5 h-5 text-white" /> </div>
                    </foreignObject>
                    <text x="385" y="105" fill="white" fontSize="24" fontWeight="bold">Excellence</text>
                    <text x="385" y="125" fill="#e2e8f0" fontSize="12">Sélection rigoureuse des</text>
                    <text x="385" y="140" fill="#e2e8f0" fontSize="12">meilleurs profils.</text>
                </g>

                {/* Level 2 (Certification) */}
                <g className="hover:opacity-90 cursor-pointer"
                    style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(-60px)', transition: 'all 0.7s ease-out 0.7s' }}>
                    <polygon 
                        points="278,165 362,165 403,265 240,265"
                        fill="url(#grad2)" stroke="#334155" strokeWidth="3"
                    />
                    <line x1="362" y1="162.5" x2="900" y2="162.5" stroke="rgba(14, 109, 11, 1)" strokeWidth="1" />
                    <circle cx="320" cy="215" r="18" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
                    <foreignObject x="300" y="197" width="36" height="36">
                        <div className="flex items-center justify-center w-full h-full"> <Award className="w-5 h-5 text-white" /> </div>
                    </foreignObject>
                    <text x="430" y="205" fill="white" fontSize="26" fontWeight="bold">Certification</text>
                    <text x="430" y="228" fill="#e2e8f0" fontSize="13">Titulaires SSIAP, CQP APS et</text>
                    <text x="430" y="245" fill="#e2e8f0" fontSize="13">formations spécialisées.</text>
                </g>

                {/* Level 3 (Formation continue) */}
                <g className="hover:opacity-90 cursor-pointer"
                    style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(-40px)', transition: 'all 0.7s ease-out 0.9s' }}>
                    <polygon
                        points="238,270 405,270 450,375 195,375"
                        fill="url(#grad3)" stroke="#334155" strokeWidth="3"
                    />
                    <line x1="403" y1="267.5" x2="900" y2="267.5" stroke="rgba(14, 109, 11, 1)" strokeWidth="1" />
                    <circle cx="320" cy="322" r="20" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
                    <foreignObject x="300" y="302" width="40" height="40">
                        <div className="flex items-center justify-center w-full h-full"> <RefreshCw className="w-6 h-6 text-white" /> </div>
                    </foreignObject>
                    <text x="475" y="312" fill="white" fontSize="28" fontWeight="bold">Formation continue</text>
                    <text x="475" y="337" fill="#e2e8f0" fontSize="14">Mise à jour régulière des compétences et techniques.</text>
                </g>

                {/* Level 4 - Base (Service client) */}
                <g className="hover:opacity-90 cursor-pointer"
                    style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(-20px)', transition: 'all 0.7s ease-out 1.1s' }}>
                    <polygon
                        points="195,380 452,380 497,480 155,480"
                        fill="url(#grad4)" stroke="#334155" strokeWidth="3"
                    />
                    <line x1="450" y1="377.5" x2="900" y2="377.5" stroke="rgba(14, 109, 11, 1)" strokeWidth="1" />
                    <circle cx="320" cy="430" r="20" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
                    <foreignObject x="300" y="410" width="40" height="40">
                        <div className="flex items-center justify-center w-full h-full"> <Headphones className="w-6 h-6 text-white" /> </div>
                    </foreignObject>
                    <text x="520" y="420" fill="white" fontSize="28" fontWeight="bold">Service client</text>
                    <text x="520" y="445" fill="#e2e8f0" fontSize="14">Sens aigu de la relation client et discrétion absolue.</text>
                </g>
            </svg>
        </div>
      </div>


      {/* 📱 Mobile Alternative - Cards Layout (Fixed min-h to ensure content display) */}
      <div className="md:hidden w-full max-w-md space-y-4 py-8">
        {/* Title for mobile */}
        <h1
            className={`text-4xl lg:text-5xl font-bold text-white text-center mb-8 leading-tight transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
            }`}
        >
            Nos Agents: Qualification et Professionnalisme
        </h1>

        {/* Excellence */}
        <div className={`bg-gradient-to-r from-yellow-600 to-yellow-700 rounded-xl p-6 border-2 border-slate-700 shadow-xl transition-all duration-700 delay-300 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
        }`}>
          <div className="flex items-start gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 border border-white/30 flex-shrink-0">
              <Star className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">Excellence</h3>
              <p className="text-sm text-slate-100">Sélection rigoureuse des meilleurs profils.</p>
            </div>
          </div>
        </div>

        {/* Certification */}
        <div className={`bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 border-2 border-slate-700 shadow-xl transition-all duration-700 delay-500 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
        }`}>
          <div className="flex items-start gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 border border-white/30 flex-shrink-0">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">Certification</h3>
              <p className="text-sm text-slate-100">Titulaires SSIAP, CQP APS et formations spécialisées.</p>
            </div>
          </div>
        </div>

        {/* Formation continue */}
        <div className={`bg-gradient-to-r from-green-700 to-green-800 rounded-xl p-6 border-2 border-slate-700 shadow-xl transition-all duration-700 delay-700 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
        }`}>
          <div className="flex items-start gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 border border-white/30 flex-shrink-0">
              <RefreshCw className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">Formation continue</h3>
              <p className="text-sm text-slate-100">Mise à jour régulière des compétences et techniques.</p>
            </div>
          </div>
        </div>

        {/* Service client */}
        <div className={`bg-gradient-to-r from-green-800 to-green-900 rounded-xl p-6 border-2 border-slate-700 shadow-xl transition-all duration-700 delay-900 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
        }`}>
          <div className="flex items-start gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 border border-white/30 flex-shrink-0">
              <Headphones className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">Service client</h3>
              <p className="text-sm text-slate-100">Sens aigu de la relation client et discrétion absolue.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}