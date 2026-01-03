
import React from 'react';

const About: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-5xl mx-auto min-h-screen">
      <div className="text-center mb-20">
        <h1 className={`text-5xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-stone-900'}`}>আমাদের গল্প</h1>
        <p className="text-amber-500 text-xl italic">"এমনি গিফটস — এক টুকরো ভালোবাসা, এক মুঠো অনুভূতি।"</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
        <div className="rounded-3xl overflow-hidden shadow-2xl">
          <img src="https://picsum.photos/seed/about1/800/1000" alt="About Brand" />
        </div>
        <div className="space-y-6 text-lg leading-relaxed font-light">
          <p className={isDarkMode ? 'text-stone-300' : 'text-stone-700'}>
            শুরুটা হয়েছিল খুব সাদামাটা ভাবে। আমরা বিশ্বাস করি, গিফট কেবল একটি বস্তু নয়, বরং এটি দাতা এবং গ্রহীতার মধ্যে এক অদৃশ্য আবেগীয় যোগসূত্র।
          </p>
          <p className={isDarkMode ? 'text-stone-300' : 'text-stone-700'}>
            কেন "এমনি গিফটস"? কারণ জীবনের সবচেয়ে সুন্দর মুহূর্তগুলো প্রায়শই কোনো বিশেষ কারণ ছাড়াই ঘটে থাকে। কোনো কারণ ছাড়াই যখন প্রিয়জনের জন্য কিছু নিয়ে আসা হয়, সেই অনুভূতির নামই "এমনি"।
          </p>
          <div className="p-6 border-l-4 border-amber-500 bg-amber-500/5 italic">
            "আমাদের প্রতিটি উপহারে থাকে একটি গল্প, যা আপনার প্রিয় মানুষের মুখে হাসি ফোটাতে সাহায্য করবে।"
          </div>
        </div>
      </div>

      <div className="text-center py-20 bg-stone-900/10 rounded-3xl border border-stone-800">
        <h2 className="text-3xl font-bold mb-10 text-amber-500">আমাদের লক্ষ্য</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-10">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">গুণগত মান</h3>
            <p className="text-stone-500">আমরা মানের সাথে কখনো আপোষ করি না। সেরা মানের মেটেরিয়াল দিয়েই আমাদের প্রোডাক্ট তৈরি।</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold">আবেগীয় সংযোগ</h3>
            <p className="text-stone-500">প্রতিটি উপহার যেন একটি হৃদয়ের কথা পৌঁছে দেয় অন্য একটি হৃদয়ে।</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold">নির্ভরযোগ্যতা</h3>
            <p className="text-stone-500">সময়ে ডেলিভারি এবং আপনার সন্তুষ্টিই আমাদের প্রধান কাম্য।</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
