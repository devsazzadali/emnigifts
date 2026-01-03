
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UI_STRINGS } from '../constants';
import { ThemeMode } from '../types';
import { motion } from 'framer-motion';
import { Heart, Moon, Sun, ShoppingBag, Settings, Sparkles } from 'lucide-react';

interface NavbarProps {
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ theme, setTheme, cartCount }) => {
  const location = useLocation();
  const isRomantic = theme === 'romantic';
  const isDark = theme === 'dark';
  const isLight = theme === 'light';

  const navItems = [
    { name: UI_STRINGS.home, path: '/' },
    { name: UI_STRINGS.shop, path: '/shop' },
    { name: UI_STRINGS.about, path: '/about' },
    { name: UI_STRINGS.contact, path: '/contact' },
  ];

  const glassStyle = isRomantic 
    ? "bg-white/10 backdrop-blur-xl border-white/20" 
    : isDark 
      ? "bg-black/80 backdrop-blur-xl border-white/10" 
      : "bg-white/80 backdrop-blur-xl border-black/5 shadow-sm";
  
  const textStyle = isRomantic || isDark ? "text-white" : "text-stone-900";
  const accentText = isRomantic ? "text-pink-200" : "text-[#A80301]";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] px-6 py-4 border-b transition-all duration-700 ${glassStyle}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className={`text-2xl font-bold tracking-tighter flex items-center gap-2 ${textStyle}`}>
          <motion.div 
            animate={isRomantic ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}} 
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Heart fill={isRomantic ? "#ff80ab" : "#A80301"} stroke={isRomantic ? "#ff80ab" : "#A80301"} size={28} />
          </motion.div>
          <span className="font-serif-title uppercase">EMNI <span className={accentText}>GIFTS</span></span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-lg transition-all relative group ${location.pathname === item.path ? 'font-bold' : ''} ${textStyle}`}
            >
              {item.name}
              <motion.span 
                layoutId="navLine"
                className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'} ${isRomantic ? 'bg-pink-300' : 'bg-[#A80301]'}`} 
              />
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-3 md:space-x-6">
          <div className={`flex items-center gap-1 p-1 rounded-full border ${isLight ? 'bg-stone-200 border-stone-300' : 'bg-black/10 dark:bg-white/5 border-black/5 dark:border-white/10'}`}>
             <button onClick={() => setTheme('light')} className={`p-2 rounded-full transition-all ${theme === 'light' ? 'bg-[#A80301] text-white shadow-lg' : 'text-stone-400 hover:text-stone-600'}`} title="Light Mode"><Sun size={16} /></button>
             <button onClick={() => setTheme('dark')} className={`p-2 rounded-full transition-all ${theme === 'dark' ? 'bg-[#A80301] text-white shadow-lg' : 'text-stone-400 hover:text-white'}`} title="Dark Mode"><Moon size={16} /></button>
             <button onClick={() => setTheme('romantic')} className={`p-2 rounded-full transition-all ${theme === 'romantic' ? 'bg-pink-500 text-white shadow-lg' : 'text-stone-400 hover:text-pink-400'}`} title="Romantic Mode"><Sparkles size={16} /></button>
          </div>
          
          <Link to="/cart" className="relative p-2 group">
            <ShoppingBag className={`transition-transform group-hover:scale-110 ${textStyle}`} size={24} />
            {cartCount > 0 && (
              <span className={`absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 ${isLight ? 'border-white' : 'border-black'}`}>
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/admin" className={`p-2 opacity-50 hover:opacity-100 transition-opacity ${textStyle}`}>
            <Settings size={20} />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
