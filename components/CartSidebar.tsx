import React from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ 
  isOpen, 
  onClose, 
  cart, 
  onRemove, 
  onUpdateQuantity 
}) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <div className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-white z-[60] shadow-2xl transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          
          <div className="flex items-center justify-between p-8 border-b border-gray-50">
            <h2 className="text-xl font-serif">Panier ({cart.reduce((a,c) => a + c.quantity, 0)})</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full transition-colors text-gray-400 hover:text-black">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-8">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-300 space-y-4">
                <ShoppingBag className="w-12 h-12 opacity-20" />
                <p className="font-light">Votre panier est vide</p>
                <button 
                  onClick={onClose} 
                  className="text-brand-black text-sm border-b border-brand-black pb-0.5 hover:text-brand-gold hover:border-brand-gold transition-colors"
                >
                  Découvrir nos produits
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex gap-6 animate-fade-in group">
                  <div className="w-20 h-28 bg-gray-50 flex-shrink-0 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-serif text-lg text-brand-black">{item.name}</h3>
                        <button 
                          onClick={() => onRemove(item.id)}
                          className="text-gray-300 hover:text-red-400 transition-colors p-1 -mt-1 -mr-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{item.volume}</p>
                    </div>
                    
                    <div className="flex items-end justify-between">
                      <div className="flex items-center border border-gray-100">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-500 transition-colors"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-500 transition-colors"
                        >
                          +
                        </button>
                      </div>
                      <p className="font-medium text-brand-black">{(item.price * item.quantity).toFixed(2)} €</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-8 bg-white border-t border-gray-50">
              <div className="flex justify-between items-end mb-8">
                <span className="text-xs uppercase tracking-[0.2em] text-gray-500">Sous-total</span>
                <span className="text-2xl font-serif">{total.toFixed(2)} €</span>
              </div>
              <p className="text-xs text-gray-400 mb-6 font-light">Taxes incluses. Frais de port calculés à l'étape suivante.</p>
              <button 
                onClick={() => alert('Checkout simulé')}
                className="w-full bg-brand-black text-white py-4 text-xs uppercase tracking-[0.2em] hover:bg-brand-gold transition-colors duration-300"
              >
                Commander
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;