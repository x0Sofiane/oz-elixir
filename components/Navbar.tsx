import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 border-b ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm border-gray-100 py-4' : 'bg-transparent border-transparent py-8'
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-8 md:px-12 flex justify-between items-center">
        
        {/* Desktop Links (Left) */}
        <div className="hidden md:flex space-x-10 items-center w-1/3">
          {NAV_LINKS.slice(0, 2).map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 ${isScrolled ? 'text-brand-black hover:text-brand-gold' : 'text-brand-black md:text-white hover:text-brand-gold'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Logo (Center) */}
        <div className="w-1/3 text-center">
          <a href="#" className={`text-3xl font-serif font-bold tracking-widest transition-colors duration-300 ${isScrolled ? 'text-brand-black' : 'text-brand-black md:text-white'}`}>
            O.Z ELIXIR
          </a>
        </div>

        {/* Desktop Links (Right) & Cart */}
        <div className="flex items-center justify-end space-x-10 w-1/3">
           <div className="hidden md:flex space-x-10">
            {NAV_LINKS.slice(2).map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 ${isScrolled ? 'text-brand-black hover:text-brand-gold' : 'text-brand-black md:text-white hover:text-brand-gold'}`}
                >
                  {link.name}
                </a>
              ))}
           </div>

          <button 
            onClick={onCartClick} 
            className={`relative group p-1 ${isScrolled ? 'text-brand-black' : 'text-brand-black md:text-white'}`}
            aria-label="Voir le panier"
          >
            <ShoppingBag className="w-5 h-5 group-hover:text-brand-gold transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-gold text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          
          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden ${isScrolled ? 'text-brand-black' : 'text-brand-black md:text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl md:hidden flex flex-col items-center py-12 space-y-8 animate-fade-in">
           {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm uppercase tracking-[0.2em] text-brand-black hover:text-brand-gold"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;