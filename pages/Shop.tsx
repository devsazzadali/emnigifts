
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { UI_STRINGS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product, Category, ThemeMode } from '../types';
import { motion } from 'framer-motion';

interface ShopProps {
  theme: ThemeMode;
  onAddToCart: (p: Product) => void;
  products: Product[];
  categories: Category[];
}

const Shop: React.FC<ShopProps> = ({ theme, onAddToCart, products, categories }) => {
  const query = new URLSearchParams(useLocation().search);
  const categoryParam = query.get('category');
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'all');
  
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  useEffect(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const isRomantic = theme === 'romantic';
  const isLight = theme === 'light';

  const titleColor = isRomantic ? 'text-[#8e0e3c]' : (isLight ? 'text-stone-900' : 'text-white');
  const subtitleColor = isRomantic ? 'text-[#a04e6e]' : (isLight ? 'text-stone-600' : 'text-stone-400');

  return (
    <div className={`pt-40 pb-24 px-6 max-w-7xl mx-auto min-h-screen transition-colors duration-700 ${isRomantic ? 'romantic-mode' : ''}`}>
      <div className="text-center mb-16">
        <h1 className={`text-5xl font-bold mb-6 font-serif-title ${titleColor}`}>আমাদের গিফট শপ</h1>
        <p className={`text-xl ${subtitleColor}`}>নিখুঁত উপহারটি খুঁজে নিন আপনার ভালোবাসার মানুষের জন্য</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-20">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-10 py-3 rounded-full font-bold transition-all shadow-lg ${
            selectedCategory === 'all' 
              ? 'bg-[#A80301] text-white' 
              : `glass ${isLight ? 'border-stone-200 text-stone-500 hover:text-stone-900' : 'border-white/10 text-stone-400 hover:text-white'}`
          }`}
        >
          সবগুলো
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-10 py-3 rounded-full font-bold transition-all shadow-lg ${
              selectedCategory === cat.id 
                ? 'bg-[#A80301] text-white' 
                : `glass ${isLight ? 'border-stone-200 text-stone-500 hover:text-stone-900' : 'border-white/10 text-stone-400 hover:text-white'}`
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12"
      >
        {filteredProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            isDarkMode={theme !== 'light'} 
            onAddToCart={onAddToCart}
          />
        ))}
      </motion.div>
      
      {filteredProducts.length === 0 && (
        <div className={`text-center py-20 border-2 border-dashed rounded-[3rem] ${isLight ? 'border-stone-200' : 'border-white/10'}`}>
          <p className="text-2xl text-stone-500">দুঃখিত, এই ক্যাটাগরিতে বর্তমানে কোনো প্রোডাক্ট নেই।</p>
        </div>
      )}
    </div>
  );
};

export default Shop;
