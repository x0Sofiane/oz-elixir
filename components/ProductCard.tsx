import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
  return (
    <div className="group relative flex flex-col items-center">
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-50 mb-6 cursor-pointer">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Minimal Add Button */}
        <button
          onClick={() => onAdd(product)}
          className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-label="Ajouter au panier"
        >
          <span className="bg-white text-brand-black px-6 py-3 text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-white transition-colors duration-300 transform translate-y-4 group-hover:translate-y-0 transition-transform">
            Ajouter au panier
          </span>
        </button>
      </div>

      <div className="text-center space-y-2">
        <h3 className="text-2xl font-serif text-brand-black">{product.name}</h3>
        <p className="text-xs text-gray-400 uppercase tracking-widest">{product.volume} — {product.scent}</p>
        <div className="w-8 h-px bg-brand-gold mx-auto my-3 opacity-50"></div>
        <p className="text-gray-500 font-light text-sm max-w-xs mx-auto leading-relaxed">
          {product.description}
        </p>
        <p className="text-lg font-medium pt-2">{product.price.toFixed(2)} €</p>
      </div>
    </div>
  );
};

export default ProductCard;