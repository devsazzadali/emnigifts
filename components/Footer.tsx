
import React from 'react';
import { UI_STRINGS } from '../constants';

interface FooterProps {
  isDarkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ isDarkMode }) => {
  return (
    <footer className={`py-12 px-6 transition-colors duration-300 ${isDarkMode ? 'bg-stone-950 text-stone-400' : 'bg-stone-100 text-stone-600'}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>EMNI <span className="text-amber-500">GIFTS</span></h2>
          <p className="text-lg italic mb-6">"উপহার নয়, এটা এক টুকরো অনুভূতি।"</p>
          <p className="max-w-md">এমনি গিফটস আপনার প্রিয় মুহূর্তগুলোকে আরও রঙিন করতে বিশ্বাসী। প্রতিটি উপহার আমরা ভালোবাসা আর যত্ন দিয়ে তৈরি করি।</p>
        </div>
        
        <div>
          <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>দ্রুত লিঙ্ক</h3>
          <ul className="space-y-2">
            <li><a href="#/shop" className="hover:text-amber-500 transition-colors">শপ</a></li>
            <li><a href="#/about" className="hover:text-amber-500 transition-colors">আমাদের সম্পর্কে</a></li>
            <li><a href="#/contact" className="hover:text-amber-500 transition-colors">যোগাযোগ</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>যোগাযোগ</h3>
          <ul className="space-y-2">
            <li>ইমেইল: hello@emnigifts.com</li>
            <li>ফোন: +৮৮০ ১২৩৪ ৫৬৭৮৯০</li>
            <li>ঢাকা, বাংলাদেশ</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-stone-800 text-center">
        <p>© ২০২৪ এমনি গিফটস। সর্বস্বত্ব সংরক্ষিত।</p>
      </div>
    </footer>
  );
};

export default Footer;
