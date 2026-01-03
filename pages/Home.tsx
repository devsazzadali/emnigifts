
import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { UI_STRINGS } from '../constants';
import { Product, ThemeMode, Category } from '../types';
import { Heart, ArrowDown, Sparkles, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';

interface HomeProps {
  theme: ThemeMode;
  onAddToCart: (p: Product) => void;
  products: Product[];
  categories: Category[];
}

const Home: React.FC<HomeProps> = ({ theme, onAddToCart, products, categories }) => {
  const isRomantic = theme === 'romantic';
  const isDark = theme === 'dark';
  const isLight = theme === 'light';
  const { scrollYProgress } = useScroll();
  
  const yHero = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const scaleHero = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);

  const featured = products.filter(p => p.isFeatured).slice(0, 3);

  const heroHeadlineColor = isRomantic ? 'text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]' : (isLight ? 'text-stone-900' : 'text-white');
  const heroSublineColor = isRomantic ? 'text-pink-100' : (isLight ? 'text-stone-700' : 'text-stone-300');
  const scrollInviteColor = isRomantic ? 'text-white' : (isLight ? 'text-stone-900' : 'text-white');

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: yHero, scale: scaleHero, opacity: opacityHero }} 
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className={`w-full h-full object-cover transition-all duration-1000 ${isRomantic ? 'brightness-75' : (isLight ? 'brightness-100 opacity-20' : 'brightness-[0.3]')}`}
          />
          {isRomantic && <div className="absolute inset-0 bg-gradient-to-b from-[#A80301]/20 to-transparent" />}
        </motion.div>
        
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className={`text-5xl md:text-8xl font-bold mb-6 font-serif-title transition-all duration-700 leading-tight ${heroHeadlineColor}`}>
              {UI_STRINGS.heroHeadline}
            </h1>
            <p className={`text-xl md:text-3xl mb-12 font-light italic opacity-90 ${heroSublineColor}`}>
              {UI_STRINGS.heroSubline}
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link 
                to="/shop" 
                className={`group px-12 py-5 font-bold text-xl rounded-full transition-all duration-500 transform hover:scale-105 shadow-2xl flex items-center gap-3 ${
                  isRomantic ? 'bg-white text-[#A80301] hover:bg-pink-50' : 'bg-[#A80301] text-white hover:bg-[#8e0201]'
                }`}
              >
                শপ ভিজিট করুন
                <motion.div
                  animate={isRomantic ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <Heart size={22} fill="currentColor" />
                </motion.div>
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 ${scrollInviteColor}`}
          >
            <span className="text-sm tracking-widest uppercase font-bold">{UI_STRINGS.scrollInvite}</span>
            <ArrowDown size={20} className={isRomantic || isLight ? "" : "text-[#A80301]"} />
          </motion.div>
        </div>
      </section>

      {/* Quote Section */}
      <section className={`py-40 text-center transition-all duration-700 ${isRomantic ? 'bg-transparent' : (isLight ? 'bg-stone-50' : 'bg-black')}`}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6"
        >
          <Sparkles className={`mx-auto mb-10 ${isRomantic ? 'text-pink-300' : 'text-amber-500'}`} size={48} />
          <h2 className={`text-4xl md:text-6xl font-serif-title leading-tight italic ${isRomantic ? 'text-white' : (isLight ? 'text-stone-900' : 'text-stone-100')}`}>
            “প্রতিটি স্ক্রলে লুকানো আছে ভালোবাসা”
          </h2>
          <div className={`w-24 h-1 mx-auto mt-12 rounded-full ${isRomantic ? 'bg-white/40' : 'bg-[#A80301]'}`} />
        </motion.div>
      </section>

      {/* Categories Grid */}
      <section className={`py-32 transition-colors duration-700 ${isRomantic ? 'bg-white/5 backdrop-blur-md' : (isLight ? 'bg-white' : 'bg-stone-900')}`}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className={`text-4xl md:text-6xl font-bold mb-4 font-serif-title ${isRomantic ? 'text-white' : (isLight ? 'text-stone-900' : 'text-stone-100')}`}>
              {UI_STRINGS.categories}
            </h2>
            <p className={`italic opacity-70 ${isLight ? 'text-stone-600' : 'text-muted'}`}>মুহূর্তগুলোকে ধরে রাখার সবচেয়ে সুন্দর উপায়</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link to={`/shop?category=${cat.id}`} className="group relative block aspect-[3/4] rounded-3xl overflow-hidden glass hover-scale shadow-2xl transition-all duration-500">
                  <img src={cat.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                    <span className="text-white text-xl font-bold">{cat.name}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={`py-32 transition-colors duration-700 ${isRomantic ? 'bg-transparent' : (isLight ? 'bg-stone-50 text-stone-900' : 'bg-stone-50 text-stone-900')}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-4">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className={`text-5xl font-bold font-serif-title mb-4 ${isRomantic ? 'text-white' : 'text-[#A80301]'}`}>
                {UI_STRINGS.featured}
              </h2>
              <p className={isRomantic ? 'text-pink-100' : (isLight ? 'text-stone-600' : 'text-stone-600')}>“যত এগোবেন, তত অনুভব করবেন”</p>
            </motion.div>
            <Link to="/shop" className={`text-lg font-bold hover:underline transition-colors ${isRomantic ? 'text-white' : 'text-[#A80301]'}`}>সবগুলো দেখুন →</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featured.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <ProductCard 
                  product={p} 
                  isDarkMode={theme !== 'light'} 
                  onAddToCart={onAddToCart} 
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Final Call */}
      <section className="py-60 relative overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516589174184-c685266e430c?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6">
           <Star className="text-white/60 mx-auto mb-8 animate-pulse" size={40} />
           <h2 className="text-4xl md:text-6xl font-serif-title text-white mb-10 leading-tight"> ভালোবাসা যখন শব্দে নয়, উপহারে কথা বলে</h2>
           <Link to="/shop" className="px-12 py-5 bg-white text-black font-bold text-xl rounded-full hover:scale-110 transition-transform inline-block">শপিং করুন</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
