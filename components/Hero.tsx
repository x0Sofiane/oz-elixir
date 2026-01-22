import React from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={HERO_IMAGE} 
          alt="Gamme O.Z Elixir" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto flex flex-col items-center">
        <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-[10px] md:text-xs uppercase tracking-[0.2em] mb-6 animate-fade-in-up backdrop-blur-sm">
          Soins Naturels & Artisanaux
        </span>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium mb-8 leading-tight animate-fade-in-up delay-100">
          L'Art du <span className="italic text-brand-gold">Soin</span>
        </h1>
        
        <p className="text-gray-200 text-base md:text-lg font-light mb-12 max-w-xl mx-auto leading-relaxed animate-fade-in-up delay-200">
          Une collection exclusive d'huiles pour barbe et cheveux, formulée pour l'homme moderne exigeant.
        </p>
        
        <div className="animate-fade-in-up delay-300 flex flex-col md:flex-row gap-4">
          <a 
            href="#shop"
            className="bg-white text-brand-black px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-brand-gold hover:text-white transition-all duration-300 min-w-[200px]"
          >
            Découvrir
          </a>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <ArrowDown className="text-white/50 w-6 h-6" />
      </div>
    </section>
  );
};

export default Hero;