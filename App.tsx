import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import Footer from './components/Footer';
import { PRODUCTS, HERO_IMAGE } from './constants';
import { CartItem, Product } from './types';
import { Leaf, Droplet, ShieldCheck, ArrowRight, Check } from 'lucide-react';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Newsletter state
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      // Simulation d'un envoi API
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="flex-grow">
        <Hero />

        {/* Philosophy / Features - Clean White */}
        <section className="py-24 md:py-32 bg-white" id="about">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl md:text-4xl font-serif mb-6">L'Excellence au Naturel</h2>
              <p className="text-gray-500 font-light leading-loose">
                Chez O.Z Elixir, nous croyons que le soin de la barbe est un rituel sacré.
                Nos produits sont conçus pour l'homme qui ne fait aucun compromis entre
                élégance et naturalité.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
              <div className="flex flex-col items-center text-center space-y-4 group">
                <Leaf className="w-8 h-8 text-brand-gold mb-2 opacity-80 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-sm font-bold uppercase tracking-widest">100% Végétal</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed max-w-xs">
                  Aucun produit chimique. Juste la puissance pure des plantes et des huiles essentielles.
                </p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4 group">
                <Droplet className="w-8 h-8 text-brand-gold mb-2 opacity-80 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-sm font-bold uppercase tracking-widest">Hydratation Pure</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed max-w-xs">
                  Une formule légère qui pénètre instantanément sans laisser de film gras.
                </p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4 group">
                <ShieldCheck className="w-8 h-8 text-brand-gold mb-2 opacity-80 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-sm font-bold uppercase tracking-widest">Savoir-Faire</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed max-w-xs">
                  Élaboré et conditionné en France avec une attention méticuleuse aux détails.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Shop Section - Minimalist */}
        <section id="shop" className="py-24 border-t border-gray-50">
          <div className="max-w-screen-xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
              <div>
                <h2 className="text-xs uppercase tracking-[0.3em] text-brand-gold mb-2">Notre Collection</h2>
                <h3 className="text-4xl font-serif text-brand-black">Les Élixirs</h3>
              </div>
              <a href="#shop" className="hidden md:flex items-center text-xs uppercase tracking-widest hover:text-brand-gold transition-colors mt-4 md:mt-0">
                Tout voir <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {PRODUCTS.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter - Functional */}
        <section className="py-32 relative overflow-hidden flex items-center justify-center">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src={HERO_IMAGE}
              alt="Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>

          <div className="max-w-2xl mx-auto text-center relative z-10 px-6 text-white">
            <h2 className="text-3xl font-serif mb-6">Rejoignez le cercle</h2>
            <p className="text-gray-200 mb-10 font-light leading-relaxed">
              Conseils d'entretien, nouveautés et offres privées. <br />
              Inscrivez-vous pour élever votre routine.
            </p>

            {isSubscribed ? (
              <div className="bg-white/10 backdrop-blur-md text-white px-6 py-4 rounded-md inline-flex items-center animate-fade-in border border-white/20">
                <Check className="w-5 h-5 mr-2" />
                <span>Merci ! Votre inscription a bien été prise en compte.</span>
              </div>
            ) : (
              <form className="flex flex-col sm:flex-row gap-0 shadow-2xl" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre adresse email"
                  className="px-6 py-4 bg-white/90 backdrop-blur-sm text-brand-black placeholder-gray-500 focus:outline-none flex-grow font-light border-none"
                />
                <button type="submit" className="bg-brand-gold text-white px-8 py-4 uppercase text-xs tracking-[0.2em] hover:bg-white hover:text-brand-black transition-colors duration-300">
                  S'inscrire
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
};

export default App;