
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartItem } from '../types';
import { UI_STRINGS } from '../constants';

interface CartProps {
  cart: CartItem[];
  isDarkMode: boolean;
  updateQuantity: (id: string, q: number) => void;
  removeFromCart: (id: string) => void;
}

const Cart: React.FC<CartProps> = ({ cart, isDarkMode, updateQuantity, removeFromCart }) => {
  const navigate = useNavigate();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 60;
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-24 px-6 text-center h-screen">
        <h2 className={`text-3xl font-bold mb-8 ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>আপনার কার্ট বর্তমানে খালি!</h2>
        <Link to="/shop" className="px-10 py-4 bg-amber-500 text-black font-bold rounded-full">শপিং শুরু করুন</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <h1 className={`text-4xl font-bold mb-12 ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>শপিং ব্যাগ</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className={`flex items-center p-6 rounded-3xl transition-all ${isDarkMode ? 'bg-stone-900/50 border border-stone-800' : 'bg-white shadow-md'}`}>
              <img src={item.image} alt={item.name} className="w-24 h-24 rounded-2xl object-cover" />
              <div className="ml-6 flex-1">
                <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>{item.name}</h3>
                <p className="text-amber-500 font-bold">{UI_STRINGS.currency} {item.price}</p>
              </div>
              
              <div className={`flex items-center rounded-full border px-3 py-1 mr-6 ${isDarkMode ? 'border-stone-700' : 'border-stone-300'}`}>
                <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="p-1">-</button>
                <span className="px-3 font-bold">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1">+</button>
              </div>
              
              <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-400 p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          ))}
        </div>
        
        <div className={`p-8 rounded-3xl h-fit ${isDarkMode ? 'bg-zinc-900' : 'bg-stone-100'}`}>
          <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>অর্ডার সামারি</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between">
              <span className="text-stone-400">সাবটোটাল</span>
              <span className={isDarkMode ? 'text-white' : 'text-black'}>{UI_STRINGS.currency} {subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-400">ডেলিভারি ফি</span>
              <span className={isDarkMode ? 'text-white' : 'text-black'}>{UI_STRINGS.currency} {deliveryFee}</span>
            </div>
            <div className="border-t border-stone-700 pt-4 flex justify-between text-xl font-bold">
              <span className={isDarkMode ? 'text-white' : 'text-black'}>সর্বমোট</span>
              <span className="text-amber-500">{UI_STRINGS.currency} {total}</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full py-4 bg-amber-500 text-black font-bold rounded-2xl hover:bg-amber-400 transition-all shadow-xl uppercase tracking-widest"
          >
            অর্ডার সম্পন্ন করুন
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
