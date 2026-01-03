
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { UI_STRINGS } from '../constants';

interface ProductCardProps {
  product: Product;
  isDarkMode: boolean;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isDarkMode, onAddToCart }) => {
  return (
    <div className={`group relative rounded-2xl overflow-hidden transition-all duration-500 transform hover:-translate-y-2 ${isDarkMode ? 'bg-zinc-900' : 'bg-white shadow-lg'}`}>
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden aspect-square">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="text-white text-sm font-medium">বিস্তারিত দেখুন</span>
        </div>
      </Link>
      
      <div className="p-5">
        <h3 className={`text-xl font-bold mb-2 truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          {product.name}
        </h3>
        <p className={`text-2xl font-semibold mb-4 text-amber-500`}>
          {UI_STRINGS.currency} {product.price}
        </p>
        
        <button 
          onClick={() => onAddToCart(product)}
          className={`w-full py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
            isDarkMode 
            ? 'bg-amber-500 text-black hover:bg-amber-400' 
            : 'bg-stone-900 text-white hover:bg-stone-800'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {UI_STRINGS.addToCart}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
