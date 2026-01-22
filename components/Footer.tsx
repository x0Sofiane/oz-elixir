import React from 'react';
import { Instagram, Facebook, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black text-white py-16 px-6" id="contact">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        
        {/* Brand */}
        <div className="space-y-4">
          <h3 className="text-2xl font-serif font-bold">O.Z ELIXIR</h3>
          <p className="text-gray-400 font-light text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
            L'excellence du soin naturel pour hommes. Des produits faits main, respectueux de votre peau et de l'environnement.
          </p>
        </div>

        {/* Links */}
        <div className="space-y-4">
          <h4 className="text-sm uppercase tracking-widest text-brand-gold mb-4">Informations</h4>
          <ul className="space-y-2 text-sm text-gray-300 font-light">
            <li><a href="#" className="hover:text-white transition-colors">Mentions Légales</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Conditions Générales de Vente</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Livraisons & Retours</a></li>
          </ul>
        </div>

        {/* Social & Contact */}
        <div className="space-y-4">
          <h4 className="text-sm uppercase tracking-widest text-brand-gold mb-4">Suivez-nous</h4>
          <div className="flex justify-center md:justify-start space-x-6">
            <a href="#" className="hover:text-brand-gold transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-brand-gold transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="mailto:contact@ozelixir.com" className="hover:text-brand-gold transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
          <p className="text-gray-500 text-xs mt-8">
            &copy; {new Date().getFullYear()} O.Z Elixir. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;