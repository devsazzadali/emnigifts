
import { Product, Category } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'romantic', name: 'রোমান্টিক উপহার', image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800' },
  { id: 'frames', name: 'কাস্টম ফটো ফ্রেম', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=800' },
  { id: 'couple', name: 'কাপল গিফট', image: 'https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=800' },
  { id: 'birthday', name: 'জন্মদিন', image: 'https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=800' },
  { id: 'anniversary', name: 'অ্যানিভার্সারি', image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'ম্যাজিক কাস্টম ফটো ফ্রেম',
    price: 1250,
    category: 'frames',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800',
    description: 'আপনার প্রিয় মুহূর্তগুলোকে চিরকাল ফ্রেমবন্দি করে রাখুন। এটি একটি ম্যাজিকাল ফ্রেম যা আপনার ঘরের সৌন্দর্য বাড়াবে।',
    isFeatured: true
  },
  {
    id: '2',
    name: 'ভালোবাসার ডায়েরি',
    price: 850,
    category: 'romantic',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=800',
    description: 'মনের কথাগুলো লিখে রাখার জন্য প্রিমিয়াম ডায়েরি। ভালোবাসা যখন শব্দে নয়, উপহারে কথা বলে।',
    isFeatured: true
  },
  {
    id: '3',
    name: 'কাপল রিং সেট',
    price: 1500,
    category: 'couple',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1516961642265-531546e84af2?auto=format&fit=crop&q=80&w=800',
    description: 'দুজনের হৃদয়ের বন্ধনকে আরও মজবুত করতে এই চমৎকার রিং সেট।',
    isFeatured: true
  }
];

export const CONTACT_INFO = {
  phone: '01306-060198',
  whatsapp: '01306060198',
  facebook: 'https://www.facebook.com/EmniGifts/',
  location: 'Rangpur, Dhaka, Bangladesh'
};

export const UI_STRINGS = {
  home: 'হোম',
  shop: 'শপ',
  about: 'আমাদের গল্প',
  contact: 'যোগাযোগ',
  admin: 'অ্যাডমিন ড্যাশবোর্ড',
  cart: 'কার্ট',
  currency: '৳',
  heroHeadline: 'উপহার নয়, এটা ভালোবাসার প্রকাশ',
  heroSubline: 'ভালোবাসা যখন শব্দে নয়, উপহারে কথা বলে',
  scrollInvite: 'স্ক্রল করুন… অনুভূতি আরও গভীর হবে',
  addToCart: 'কার্টে যোগ করুন',
  buyNow: 'এখনই কিনুন',
  whatsappOrder: 'WhatsApp-এ অর্ডার করুন',
  messengerOrder: 'Facebook-এ মেসেজ করুন',
  categories: 'ক্যাটাগরি',
  featured: 'বিশেষ উপহারসমূহ',
  hoverGift: 'এই উপহারটা তাকেই মানায়',
  hoverPerfect: 'ভালোবাসার জন্য পারফেক্ট চয়েস',
  whatsapp: 'WhatsApp',
  messenger: 'Messenger',
  call: 'কল করুন'
};
