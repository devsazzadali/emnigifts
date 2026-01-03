
import React from 'react';
import { UI_STRINGS } from '../constants';

const Contact: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto min-h-screen text-center">
      <h1 className={`text-5xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>{UI_STRINGS.contact}</h1>
      <p className={`text-xl mb-16 ${isDarkMode ? 'text-stone-400' : 'text-stone-600'}`}>আমরা আপনার কথা শুনতে সবসময় প্রস্তুত</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        <a 
          href="https://wa.me/8801234567890" 
          target="_blank" 
          rel="noreferrer"
          className="flex flex-col items-center p-10 rounded-3xl bg-[#25D366]/10 border border-[#25D366]/20 hover:scale-105 transition-all group"
        >
          <div className="w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center mb-6 shadow-lg group-hover:shadow-[#25D366]/50">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.7 17.7 68.9 27.1 106.1 27.1h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.6-30.6-38.2-3.2-5.6-.3-8.6 2.4-11.4 2.5-2.5 5.6-6.5 8.3-9.7 2.8-3.3 3.7-5.6 5.6-9.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.7 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
          </div>
          <span className="font-bold text-lg">{UI_STRINGS.whatsapp}</span>
          <p className="text-stone-500 mt-2 text-sm">চ্যাট করুন যেকোনো সময়</p>
        </a>

        <a 
          href="https://m.me/emnigifts" 
          target="_blank" 
          rel="noreferrer"
          className="flex flex-col items-center p-10 rounded-3xl bg-[#0084FF]/10 border border-[#0084FF]/20 hover:scale-105 transition-all group"
        >
          <div className="w-16 h-16 bg-[#0084FF] rounded-full flex items-center justify-center mb-6 shadow-lg group-hover:shadow-[#0084FF]/50">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 448 512"><path d="M256.55 8C116.52 8 8 110.34 8 248.57c0 72.3 29.71 134.78 78.07 177.94 8.35 7.51 6.63 11.86 8.05 58.23 0.13 4.3 3.4 7.82 7.69 8.29 41.6 4.54 75.33-14.99 81.18-18.39 16.35 4.91 33.72 7.49 53.56 7.49 140.03 0 248.55-102.34 248.55-240.57C485.1 110.34 376.58 8 256.55 8zM372 208.6l-78.2 124.2c-10.4 16.6-32.7 21.2-48.7 10.1l-63.5-43.9-114.5 73.6c-13.4 8.6-30.8-7.2-22.1-20.7l78.2-124.2c10.4-16.6 32.7-21.2 48.7-10.1l63.5 43.9 114.5-73.6c13.3-8.6 30.7 7.2 22.1 20.7z"/></svg>
          </div>
          <span className="font-bold text-lg">{UI_STRINGS.messenger}</span>
          <p className="text-stone-500 mt-2 text-sm">ইনবক্সে নক দিন</p>
        </a>

        <a 
          href="tel:+8801234567890" 
          className="flex flex-col items-center p-10 rounded-3xl bg-amber-500/10 border border-amber-500/20 hover:scale-105 transition-all group"
        >
          <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mb-6 shadow-lg group-hover:shadow-amber-500/50">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <span className="font-bold text-lg">{UI_STRINGS.call}</span>
          <p className="text-stone-500 mt-2 text-sm">সরাসরি কথা বলুন</p>
        </a>
      </div>

      <div className="mt-24 p-12 rounded-3xl border border-stone-800 text-left">
         <h2 className="text-2xl font-bold mb-8 text-amber-500">মেসেজ পাঠান</h2>
         <form className="space-y-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <input type="text" placeholder="নাম" className={`w-full p-4 rounded-xl border ${isDarkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'} outline-none focus:border-amber-500`} />
             <input type="email" placeholder="ইমেইল" className={`w-full p-4 rounded-xl border ${isDarkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'} outline-none focus:border-amber-500`} />
           </div>
           <textarea rows={5} placeholder="আপনার কথা..." className={`w-full p-4 rounded-xl border ${isDarkMode ? 'bg-stone-900 border-stone-800' : 'bg-white border-stone-200'} outline-none focus:border-amber-500`}></textarea>
           <button className="px-10 py-4 bg-amber-500 text-black font-bold rounded-xl hover:bg-amber-400 transition-all">সাবমিট করুন</button>
         </form>
      </div>
    </div>
  );
};

export default Contact;
