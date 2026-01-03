
import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UI_STRINGS, CONTACT_INFO } from '../constants';
import { Product, ThemeMode, Order } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Facebook, Send, Heart, MapPin, Package, ShoppingCart, ArrowLeft, Star } from 'lucide-react';

interface ProductDetailProps {
  theme: ThemeMode;
  onAddToCart: (p: Product) => void;
  products: Product[];
  logOrder: (order: Order) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ theme, onAddToCart, products, logOrder }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [showOrderOverlay, setShowOrderOverlay] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ name: '', phone: '' });
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  
  // State for image zoom feature
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  if (!product) {
    return (
      <div className="pt-40 text-center h-screen flex flex-col items-center justify-center">
        <h2 className="text-3xl font-serif-title mb-6">দুঃখিত, গিফটটি খুঁজে পাওয়া যায়নি!</h2>
        <button onClick={() => navigate('/shop')} className="px-8 py-3 bg-[#A80301] text-white rounded-full font-bold transition-all hover:scale-105">শপ এ ফিরে যান</button>
      </div>
    );
  }

  const isRomantic = theme === 'romantic';
  const textPrimary = isRomantic || theme === 'dark' ? 'text-white' : 'text-stone-900';
  const textMuted = isRomantic ? 'text-pink-100/70' : 'text-stone-500';

  const images = [
    product.image,
    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=800",
  ];

  const handleOrder = (platform: 'whatsapp' | 'messenger') => {
    if (!customerInfo.name || !customerInfo.phone) {
      alert('অনুগ্রহ করে নাম এবং ফোন নম্বর দিন।');
      return;
    }

    const order: Order = {
      id: Date.now().toString(),
      productId: product.id,
      productName: product.name,
      customerName: customerInfo.name,
      customerPhone: customerInfo.phone,
      date: new Date().toLocaleDateString('bn-BD'),
      status: 'pending',
      platform,
      total: product.price * quantity
    };

    logOrder(order);

    if (platform === 'whatsapp') {
      const text = `আসসালামু আলাইকুম, আমি এই প্রোডাক্টটি অর্ডার করতে চাই:\n\nঅর্ডারকারী: ${customerInfo.name}\nফোন: ${customerInfo.phone}\nপ্রোডাক্ট: ${product.name}\nদাম: ${product.price} টাকা\nপরিমাণ: ${quantity}\n\nলিঙ্ক: ${window.location.href}`;
      const url = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
    } else {
      window.open(CONTACT_INFO.facebook, '_blank');
    }
    
    setShowOrderOverlay(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div className={`pt-32 pb-24 px-6 min-h-screen transition-all duration-700`}>
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={() => navigate(-1)} 
          className={`mb-8 flex items-center gap-2 font-bold transition-all hover:-translate-x-1 ${textPrimary}`}
        >
          <ArrowLeft size={20} /> ফিরে যান
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Gallery */}
          <div className="space-y-6">
            <motion.div 
              ref={imageContainerRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsZooming(true)}
              onMouseLeave={() => setIsZooming(false)}
              layoutId={`product-image-${product.id}`}
              className="rounded-[2.5rem] overflow-hidden aspect-square glass border-white/20 shadow-2xl relative cursor-zoom-in"
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImageIdx}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ 
                    opacity: 1, 
                    scale: isZooming ? 2 : 1,
                    transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
                  }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ 
                    duration: 0.4,
                    scale: { duration: 0.2 },
                    opacity: { duration: 0.5 }
                  }}
                  src={images[activeImageIdx]} 
                  alt={product.name} 
                  className="w-full h-full object-cover" 
                />
              </AnimatePresence>
              {isRomantic && <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-pink-500/10 to-transparent" />}
              
              {/* Optional: Visual hint for zoom */}
              {!isZooming && (
                <div className="absolute bottom-6 right-6 p-3 rounded-full bg-black/20 backdrop-blur-md text-white/70 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                </div>
              )}
            </motion.div>
            
            <div className="flex gap-4 overflow-x-auto pb-4">
              {images.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveImageIdx(i)}
                  className={`w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 border-2 transition-all ${activeImageIdx === i ? (isRomantic ? 'border-pink-300 scale-105 shadow-lg' : 'border-[#A80301] scale-105 shadow-lg') : 'border-transparent opacity-60'}`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-6">
                 <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${isRomantic ? 'bg-pink-500/20 text-pink-200' : 'bg-[#A80301]/10 text-[#A80301]'}`}>
                   {product.category}
                 </span>
                 <div className="flex text-amber-500"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div>
              </div>

              <h1 className={`text-4xl md:text-6xl font-bold font-serif-title mb-6 leading-tight ${textPrimary}`}>
                {product.name}
              </h1>
              
              <div className="flex items-end gap-4 mb-10">
                <span className={`text-5xl font-bold ${isRomantic ? 'text-pink-300' : 'text-[#A80301]'}`}>
                  {UI_STRINGS.currency}{product.price}
                </span>
                <span className={`text-xl line-through opacity-40 mb-1 ${textPrimary}`}>
                  {UI_STRINGS.currency}{Math.round(product.price * 1.3)}
                </span>
              </div>
              
              <p className={`text-xl leading-relaxed mb-12 font-light italic ${isRomantic ? 'text-pink-50' : (theme === 'dark' ? 'text-stone-300' : 'text-stone-600')}`}>
                “{product.description}”
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-center gap-8">
                  <div className={`flex items-center rounded-full border glass ${isRomantic ? 'border-white/20' : 'border-stone-300'} px-6 py-2`}>
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className={`text-2xl p-2 ${textPrimary}`}>-</button>
                    <span className={`px-8 text-2xl font-bold ${textPrimary}`}>{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className={`text-2xl p-2 ${textPrimary}`}>+</button>
                  </div>
                  <div className={textMuted}>
                    মোট: <span className={`font-bold text-2xl ${isRomantic ? 'text-pink-200' : 'text-[#A80301]'}`}>৳{product.price * quantity}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => onAddToCart(product)}
                    className={`flex-1 py-5 px-8 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl hover:scale-105 ${isRomantic ? 'bg-white text-black hover:bg-pink-50' : 'bg-black text-white hover:bg-stone-800'}`}
                  >
                    <ShoppingCart size={20} />
                    {UI_STRINGS.addToCart}
                  </button>
                  <button 
                    onClick={() => setShowOrderOverlay(true)}
                    className={`flex-1 py-5 px-8 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl hover:scale-105 ${isRomantic ? 'bg-pink-500 text-white' : 'bg-[#A80301] text-white hover:bg-[#8e0201]'}`}
                  >
                    <Heart size={20} fill="currentColor" />
                    অর্ডার করুন
                  </button>
                </div>
              </div>

              <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 p-8 rounded-[2rem] glass border border-white/10`}>
                <div className="flex items-center gap-4 text-sm font-medium opacity-80">
                  <div className="p-3 bg-white/5 rounded-full"><MapPin size={18} className={isRomantic ? "text-pink-300" : "text-[#A80301]"} /></div>
                  রংপুর ও ঢাকা দ্রুত ডেলিভারি
                </div>
                <div className="flex items-center gap-4 text-sm font-medium opacity-80">
                  <div className="p-3 bg-white/5 rounded-full"><Package size={18} className={isRomantic ? "text-pink-300" : "text-[#A80301]"} /></div>
                  ১০০% প্রিমিয়াম গিফট প্যাকেজিং
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Order Dialog */}
      <AnimatePresence>
        {showOrderOverlay && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
              onClick={() => setShowOrderOverlay(false)} 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-zinc-900 rounded-[2.5rem] p-10 border border-white/10 shadow-2xl text-white"
            >
              <h2 className="text-3xl font-bold mb-2 font-serif-title">অর্ডার নিশ্চিত করুন</h2>
              <p className="text-stone-400 mb-8">অনুগ্রহ করে আপনার তথ্য দিন যাতে আমরা যোগাযোগ করতে পারি</p>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-400 ml-2">আপনার নাম</label>
                  <input 
                    type="text" 
                    required
                    placeholder="আপনার পূর্ণ নাম"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none focus:border-pink-500 transition-all" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-400 ml-2">ফোন নম্বর</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="০১৩xxxxxxx"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 p-5 rounded-2xl outline-none focus:border-pink-500 transition-all" 
                  />
                </div>

                <div className="pt-4 space-y-4">
                  <button 
                    onClick={() => handleOrder('whatsapp')}
                    className="w-full py-4 bg-[#25D366] text-white font-bold rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform"
                  >
                    <MessageCircle size={20} /> {UI_STRINGS.whatsappOrder}
                  </button>
                  <button 
                    onClick={() => handleOrder('messenger')}
                    className="w-full py-4 bg-[#0084FF] text-white font-bold rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform"
                  >
                    <Facebook size={20} /> {UI_STRINGS.messengerOrder}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductDetail;
