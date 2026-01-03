
import React, { useState } from 'react';
import { Product, Category, ThemeMode } from '../types';
// Imported UI_STRINGS
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, UI_STRINGS } from '../constants';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';

interface AdminProps {
  theme: ThemeMode;
}

const Admin: React.FC<AdminProps> = ({ theme }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('emni_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('emni_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Product>>({});

  const saveToStorage = (newProducts: Product[]) => {
    localStorage.setItem('emni_products', JSON.stringify(newProducts));
    setProducts(newProducts);
  };

  const handleAddProduct = () => {
    // Added missing stock property to the newProduct object
    const newProduct: Product = {
      id: Date.now().toString(),
      name: 'নতুন গিফট',
      price: 1000,
      category: categories[0].id,
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800',
      description: 'প্রোডাক্টের বর্ণনা এখানে লিখুন।',
      stock: 10,
      isFeatured: false
    };
    saveToStorage([...products, newProduct]);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('আপনি কি নিশ্চিত যে এই গিফটটি মুছতে চান?')) {
      saveToStorage(products.filter(p => p.id !== id));
    }
  };

  const handleEdit = (p: Product) => {
    setIsEditing(p.id);
    setEditForm(p);
  };

  const handleSaveEdit = () => {
    const updated = products.map(p => p.id === isEditing ? { ...p, ...editForm } : p);
    saveToStorage(updated as Product[]);
    setIsEditing(null);
  };

  const isRomantic = theme === 'romantic';

  return (
    <div className={`pt-40 pb-24 px-6 max-w-7xl mx-auto min-h-screen ${isRomantic ? 'bg-black text-white' : ''}`}>
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-5xl font-bold font-serif-title">অ্যাডমিন ড্যাশবোর্ড</h1>
        <button 
          onClick={handleAddProduct}
          className="flex items-center gap-2 px-8 py-4 bg-[#A80301] text-white font-bold rounded-2xl hover:scale-105 transition-all"
        >
          <Plus size={24} /> নতুন গিফট যুক্ত করুন
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {products.map(product => (
          <div key={product.id} className={`p-8 rounded-[2rem] border transition-all ${isRomantic ? 'bg-white/5 border-white/10' : 'bg-white shadow-xl border-stone-100'}`}>
            {isEditing === product.id ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input 
                    className="w-full p-4 rounded-xl bg-black/20 border border-white/20"
                    value={editForm.name} 
                    onChange={e => setEditForm({...editForm, name: e.target.value})} 
                    placeholder="নাম"
                  />
                  <input 
                    className="w-full p-4 rounded-xl bg-black/20 border border-white/20"
                    type="number"
                    value={editForm.price} 
                    onChange={e => setEditForm({...editForm, price: parseInt(e.target.value)})} 
                    placeholder="দাম"
                  />
                  <select 
                    className="w-full p-4 rounded-xl bg-black/20 border border-white/20"
                    value={editForm.category}
                    onChange={e => setEditForm({...editForm, category: e.target.value})}
                  >
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <input 
                    className="w-full p-4 rounded-xl bg-black/20 border border-white/20"
                    value={editForm.image} 
                    onChange={e => setEditForm({...editForm, image: e.target.value})} 
                    placeholder="ছবির লিঙ্ক (URL)"
                  />
                </div>
                <textarea 
                  className="w-full p-4 rounded-xl bg-black/20 border border-white/20"
                  rows={4}
                  value={editForm.description}
                  onChange={e => setEditForm({...editForm, description: e.target.value})}
                />
                <div className="flex gap-4">
                  <button onClick={handleSaveEdit} className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-xl"><Save size={18}/> সেভ করুন</button>
                  <button onClick={() => setIsEditing(null)} className="flex items-center gap-2 px-6 py-2 bg-stone-600 text-white rounded-xl"><X size={18}/> বাতিল</button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row items-center gap-8">
                <img src={product.image} className="w-32 h-32 rounded-3xl object-cover" alt="" />
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <p className="text-stone-400 mb-2">{product.category} | {UI_STRINGS.currency} {product.price}</p>
                  <p className="line-clamp-1 opacity-60">{product.description}</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => handleEdit(product)} className="p-3 bg-blue-600/20 text-blue-500 rounded-full hover:bg-blue-600 hover:text-white transition-all"><Edit2 size={20}/></button>
                  <button onClick={() => handleDeleteProduct(product.id)} className="p-3 bg-red-600/20 text-red-500 rounded-full hover:bg-red-600 hover:text-white transition-all"><Trash2 size={20}/></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;