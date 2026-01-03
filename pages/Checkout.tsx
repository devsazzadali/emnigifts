
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface CheckoutProps {
  isDarkMode: boolean;
  clearCart: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ isDarkMode, clearCart }) => {
  const navigate = useNavigate();

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    alert('অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। আমরা দ্রুত আপনার সাথে যোগাযোগ করব।');
    clearCart();
    navigate('/');
  };

  const inputClass = `w-full px-6 py-4 rounded-2xl border transition-all outline-none ${
    isDarkMode 
      ? 'bg-stone-900 border-stone-800 focus:border-amber-500 text-white' 
      : 'bg-white border-stone-200 focus:border-amber-500 text-black'
  }`;

  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto min-h-screen">
      <h1 className={`text-4xl font-bold mb-12 text-center ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>শিপিং ডিটেইলস</h1>
      
      <form onSubmit={handleConfirm} className={`p-10 rounded-3xl space-y-8 ${isDarkMode ? 'bg-zinc-900' : 'bg-stone-50 shadow-xl'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-amber-500 font-bold block ml-2">পূর্ণ নাম</label>
            <input required type="text" className={inputClass} placeholder="আপনার নাম লিখুন" />
          </div>
          <div className="space-y-2">
            <label className="text-amber-500 font-bold block ml-2">ফোন নম্বর</label>
            <input required type="tel" className={inputClass} placeholder="০১xxxxxxxxx" />
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-amber-500 font-bold block ml-2">বিস্তারিত ঠিকানা</label>
          <textarea required rows={4} className={inputClass} placeholder="বাসা নম্বর, রোড, এলাকা..."></textarea>
        </div>
        
        <div className="space-y-2">
          <label className="text-amber-500 font-bold block ml-2">পেমেন্ট মেথড</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${isDarkMode ? 'bg-stone-800 border-transparent hover:border-amber-500' : 'bg-white border-stone-200 hover:border-amber-500'}`}>
              <input type="radio" name="payment" defaultChecked className="mr-3 accent-amber-500" />
              <span>ক্যাশ অন ডেলিভারি (COD)</span>
            </label>
            <label className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${isDarkMode ? 'bg-stone-800 border-transparent hover:border-amber-500' : 'bg-white border-stone-200 hover:border-amber-500'}`}>
              <input type="radio" name="payment" disabled className="mr-3 accent-amber-500" />
              <span className="opacity-50">বিকাশ/নগদ (শীঘ্রই আসছে)</span>
            </label>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-5 bg-amber-500 text-black font-bold text-xl rounded-2xl hover:bg-amber-400 transition-all shadow-xl"
        >
          অর্ডার নিশ্চিত করুন
        </button>
      </form>
    </div>
  );
};

export default Checkout;
