
import React, { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Product, Category, Order } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  ListTree, 
  ShoppingCart, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit2, 
  TrendingUp, 
  CheckCircle,
  Clock,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';

interface AdminDashboardProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  categories: Category[];
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  products, setProducts, categories, setCategories, orders, setOrders 
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('emni_admin_session');
    navigate('/');
    window.location.reload();
  };

  const menuItems = [
    { name: 'ওভারভিউ', icon: LayoutDashboard, path: '/admin' },
    { name: 'প্রোডাক্টস', icon: Package, path: '/admin/products' },
    { name: 'ক্যাটাগরি', icon: ListTree, path: '/admin/categories' },
    { name: 'অর্ডার্স', icon: ShoppingCart, path: '/admin/orders' },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-8 mb-6">
        <h2 className="text-2xl font-bold font-serif-title uppercase tracking-tighter text-white">
          Emni <span className="text-[#A80301]">Admin</span>
        </h2>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={`flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-300 ${
                isActive ? 'bg-[#A80301] text-white shadow-[0_10px_20px_rgba(168,3,1,0.3)]' : 'text-stone-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="font-bold">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-6">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-zinc-800 text-red-500 hover:bg-red-500 hover:text-white transition-all font-bold group"
        >
          <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
          লগআউট
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white flex flex-col pt-20">
      {/* Mobile Toggle */}
      <div className="md:hidden fixed bottom-6 right-6 z-[200]">
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-4 bg-[#A80301] rounded-full shadow-2xl text-white"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-72 bg-zinc-950 border-r border-white/5">
          <SidebarContent />
        </aside>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {isSidebarOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[150] md:hidden"
                onClick={() => setIsSidebarOpen(false)}
              />
              <motion.aside 
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                className="fixed top-0 left-0 bottom-0 w-72 bg-zinc-950 z-[160] md:hidden shadow-2xl"
              >
                <SidebarContent />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Content */}
        <main className="flex-1 p-6 md:p-12 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Overview products={products} categories={categories} orders={orders} />} />
            <Route path="/products" element={<ProductManager products={products} setProducts={setProducts} categories={categories} />} />
            <Route path="/categories" element={<CategoryManager categories={categories} setCategories={setCategories} />} />
            <Route path="/orders" element={<OrderManager orders={orders} setOrders={setOrders} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

// --- Sub-Views ---

const Overview = ({ products, categories, orders }: any) => {
  const totalRevenue = orders.reduce((sum: number, o: any) => sum + o.total, 0);
  const pendingOrders = orders.filter((o: any) => o.status === 'pending').length;

  const stats = [
    { name: 'মোট প্রোডাক্ট', value: products.length, icon: Package, color: 'text-blue-400' },
    { name: 'মোট ক্যাটাগরি', value: categories.length, icon: ListTree, color: 'text-purple-400' },
    { name: 'মোট অর্ডার', value: orders.length, icon: ShoppingCart, color: 'text-green-400' },
    { name: 'মোট রেভিনিউ', value: `৳${totalRevenue}`, icon: TrendingUp, color: 'text-amber-400' },
  ];

  return (
    <div className="space-y-12 max-w-6xl">
      <div>
        <h1 className="text-4xl font-bold font-serif-title mb-2">এডমিন ওভারভিউ</h1>
        <p className="text-stone-500">আপনার শপের বর্তমান অবস্থা এক পলকে দেখুন</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 rounded-[2rem] glass border border-white/10 hover:border-white/20 transition-all group"
          >
            <div className={`p-4 rounded-2xl bg-white/5 w-fit mb-6 group-hover:scale-110 transition-transform ${stat.color}`}>
              <stat.icon size={28} />
            </div>
            <p className="text-stone-500 text-sm font-bold uppercase tracking-widest mb-1">{stat.name}</p>
            <p className="text-4xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="p-10 rounded-[2.5rem] glass border border-white/10">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <Clock size={24} className="text-amber-500" /> সাম্প্রতিক অর্ডার
            </h3>
            <Link to="/admin/orders" className="text-stone-400 hover:text-white flex items-center gap-1 text-sm font-bold">সবগুলো <ChevronRight size={16}/></Link>
          </div>
          <div className="space-y-6">
            {orders.slice(0, 5).map((order: any) => (
              <div key={order.id} className="flex justify-between items-center p-5 rounded-[1.5rem] bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-bold text-[#A80301]">{order.customerName.charAt(0)}</div>
                  <div>
                    <p className="font-bold">{order.customerName}</p>
                    <p className="text-xs text-stone-500">{order.productName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-amber-500">৳{order.total}</p>
                  <p className="text-[10px] text-stone-600 uppercase tracking-tighter">{order.date}</p>
                </div>
              </div>
            ))}
            {orders.length === 0 && <p className="text-stone-500 text-center py-12">এখনো কোনো অর্ডার নেই</p>}
          </div>
        </div>

        <div className="p-10 rounded-[2.5rem] glass border border-white/10">
          <h3 className="text-2xl font-bold mb-10 flex items-center gap-3">
            <TrendingUp size={24} className="text-green-500" /> কুইক সামারি
          </h3>
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between font-bold">
                <span className="text-stone-400 uppercase tracking-widest text-xs">পেন্ডিং অর্ডার</span>
                <span>{pendingOrders}</span>
              </div>
              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(pendingOrders / (orders.length || 1)) * 100}%` }}
                  className="h-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" 
                />
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-[#A80301]/10 border border-[#A80301]/20 flex items-center justify-between">
               <div>
                 <p className="text-white font-bold mb-1">প্রোডাক্ট স্টক চেক</p>
                 <p className="text-xs text-stone-500">স্টক নিয়মিত আপডেট রাখুন</p>
               </div>
               {/* Added missing ArrowRight icon */}
               <Link to="/admin/products" className="p-2 bg-[#A80301] rounded-full text-white"><ArrowRight size={20}/></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductManager = ({ products, setProducts, categories }: any) => {
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const newProd = {
      id: editing ? editing.id : Date.now().toString(),
      name: formData.get('name') as string,
      price: parseInt(formData.get('price') as string),
      stock: parseInt(formData.get('stock') as string),
      category: formData.get('category') as string,
      image: formData.get('image') as string,
      description: formData.get('description') as string,
      isFeatured: formData.get('isFeatured') === 'on'
    };

    if (editing) {
      setProducts(products.map((p: any) => p.id === editing.id ? newProd : p));
    } else {
      setProducts([...products, newProd]);
    }
    setShowModal(false);
    setEditing(null);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold font-serif-title">প্রোডাক্ট লিস্ট</h1>
          <p className="text-stone-500">আপনার শপের সকল গিফট ম্যানেজ করুন</p>
        </div>
        <button 
          onClick={() => { setEditing(null); setShowModal(true); }}
          className="flex items-center gap-3 px-8 py-4 bg-[#A80301] text-white font-bold rounded-2xl shadow-xl hover:scale-105 transition-all"
        >
          <Plus size={24} /> নতুন গিফট
        </button>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-white/5">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-stone-400 uppercase text-xs font-bold tracking-widest">
            <tr>
              <th className="p-6">প্রোডাক্ট</th>
              <th className="p-6">ক্যাটাগরি</th>
              <th className="p-6">দাম</th>
              <th className="p-6">স্টক</th>
              <th className="p-6 text-right">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {products.map((p: any) => (
              <tr key={p.id} className="hover:bg-white/5 transition-all group">
                <td className="p-6">
                  <div className="flex items-center gap-4">
                    <img src={p.image} className="w-14 h-14 rounded-2xl object-cover shadow-lg group-hover:scale-110 transition-transform" />
                    <span className="font-bold">{p.name}</span>
                  </div>
                </td>
                <td className="p-6">
                  <span className="px-3 py-1 bg-white/5 rounded-full text-xs opacity-70">
                    {categories.find((c:any)=>c.id===p.category)?.name || p.category}
                  </span>
                </td>
                <td className="p-6 font-bold text-amber-500">৳{p.price}</td>
                <td className="p-6">
                   <span className={p.stock < 5 ? 'text-red-500 font-bold' : 'text-stone-400'}>{p.stock}</span>
                </td>
                <td className="p-6 text-right">
                  <div className="flex justify-end gap-3">
                    <button onClick={() => { setEditing(p); setShowModal(true); }} className="p-3 text-blue-400 hover:bg-blue-400/10 rounded-xl transition-all"><Edit2 size={18} /></button>
                    <button onClick={() => { if(confirm('মুছতে চান?')) setProducts(products.filter((i:any)=>i.id !== p.id))} } className="p-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setShowModal(false)} />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-2xl bg-zinc-950 rounded-[3rem] p-12 border border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-3xl font-bold mb-10 font-serif-title">{editing ? 'গিফট এডিট করুন' : 'নতুন গিফট যুক্ত করুন'}</h2>
              <form onSubmit={saveProduct} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-stone-500 ml-2 uppercase">নাম</label>
                    <input name="name" defaultValue={editing?.name} required className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:border-[#A80301] transition-all" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-stone-500 ml-2 uppercase">ক্যাটাগরি</label>
                    <select name="category" defaultValue={editing?.category} className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:border-[#A80301] transition-all appearance-none">
                      {categories.map((c: any) => <option key={c.id} value={c.id} className="bg-zinc-900">{c.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-stone-500 ml-2 uppercase">দাম (৳)</label>
                    <input name="price" type="number" defaultValue={editing?.price} required className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-stone-500 ml-2 uppercase">স্টক</label>
                    <input name="stock" type="number" defaultValue={editing?.stock} required className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-stone-500 ml-2 uppercase">ছবির লিঙ্ক (URL)</label>
                  <input name="image" defaultValue={editing?.image} required className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-stone-500 ml-2 uppercase">বর্ণনা</label>
                  <textarea name="description" defaultValue={editing?.description} rows={3} className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none" />
                </div>
                <div className="flex items-center gap-4 ml-2">
                  <input type="checkbox" name="isFeatured" defaultChecked={editing?.isFeatured} id="isFeatured" className="w-5 h-5 accent-[#A80301]" />
                  <label htmlFor="isFeatured" className="text-sm font-bold text-stone-300">ফিচার্ড প্রোডাক্ট হিসেবে দেখান</label>
                </div>
                <div className="flex gap-4 pt-6">
                  <button type="submit" className="flex-1 py-5 bg-[#A80301] text-white font-bold rounded-2xl shadow-lg hover:bg-[#8e0201] transition-all">সেভ করুন</button>
                  <button type="button" onClick={() => setShowModal(false)} className="px-10 py-5 bg-zinc-800 text-stone-400 font-bold rounded-2xl">বাতিল</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CategoryManager = ({ categories, setCategories }: any) => {
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const saveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const newCat = {
      id: editing ? editing.id : (formData.get('name') as string).toLowerCase().replace(/\s/g, '-'),
      name: formData.get('name') as string,
      image: formData.get('image') as string,
    };

    if (editing) {
      setCategories(categories.map((c: any) => c.id === editing.id ? newCat : c));
    } else {
      setCategories([...categories, newCat]);
    }
    setShowModal(false);
    setEditing(null);
  };

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-serif-title">ক্যাটাগরি লিস্ট</h1>
          <p className="text-stone-500">শপের গিফট ক্যাটাগরি ম্যানেজ করুন</p>
        </div>
        <button 
          onClick={() => { setEditing(null); setShowModal(true); }}
          className="flex items-center gap-3 px-8 py-4 bg-[#A80301] text-white font-bold rounded-2xl shadow-xl transition-all hover:scale-105"
        >
          <Plus size={24} /> নতুন ক্যাটাগরি
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {categories.map((cat: any) => (
          <div key={cat.id} className="rounded-[2.5rem] glass border border-white/10 overflow-hidden flex flex-col group">
            <div className="h-48 overflow-hidden">
              <img src={cat.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="p-8 flex justify-between items-center">
              <h3 className="font-bold text-xl">{cat.name}</h3>
              <div className="flex gap-2">
                <button onClick={() => { setEditing(cat); setShowModal(true); }} className="p-3 text-blue-400 hover:bg-blue-400/10 rounded-xl transition-all"><Edit2 size={18} /></button>
                <button onClick={() => { if(confirm('মুছতে চান?')) setCategories(categories.filter((c:any)=>c.id !== cat.id))} } className="p-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all"><Trash2 size={18} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setShowModal(false)} />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-md bg-zinc-950 rounded-[3rem] p-12 border border-white/10 shadow-2xl"
          >
            <h2 className="text-3xl font-bold mb-10 font-serif-title">{editing ? 'ক্যাটাগরি এডিট' : 'নতুন ক্যাটাগরি'}</h2>
            <form onSubmit={saveCategory} className="space-y-8">
              <div className="space-y-3">
                <label className="text-sm font-bold text-stone-500 ml-2 uppercase">নাম</label>
                <input name="name" defaultValue={editing?.name} required className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:border-[#A80301]" />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-stone-500 ml-2 uppercase">ছবির লিঙ্ক (URL)</label>
                <input name="image" defaultValue={editing?.image} required className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none" />
              </div>
              <div className="flex gap-4 pt-6">
                <button type="submit" className="flex-1 py-5 bg-[#A80301] text-white font-bold rounded-2xl shadow-xl">সেভ করুন</button>
                <button type="button" onClick={() => setShowModal(false)} className="px-8 py-5 bg-zinc-800 text-stone-400 font-bold rounded-2xl">বাতিল</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

const OrderManager = ({ orders, setOrders }: any) => {
  const [filter, setFilter] = useState('all');

  const updateStatus = (id: string, status: string) => {
    setOrders(orders.map((o: any) => o.id === id ? { ...o, status } : o));
  };

  const filtered = filter === 'all' ? orders : orders.filter((o: any) => o.status === filter);

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold font-serif-title">অর্ডার লিস্ট</h1>
          <p className="text-stone-500">কাস্টমারদের অর্ডার হ্যান্ডেল করুন</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
          {['all', 'pending', 'delivered'].map((f) => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                filter === f ? 'bg-[#A80301] text-white shadow-lg' : 'text-stone-500 hover:text-white'
              }`}
            >
              {f === 'all' ? 'সবগুলো' : f === 'pending' ? 'পেন্ডিং' : 'ডেলিভার্ড'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {filtered.map((order: any) => (
          <motion.div 
            layout
            key={order.id} 
            className="p-8 rounded-[2.5rem] glass border border-white/10 flex flex-col md:flex-row items-center gap-10 hover:border-white/20 transition-all"
          >
            <div className="flex-1 w-full">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                  order.status === 'pending' ? 'bg-amber-500/20 text-amber-500' : 'bg-green-500/20 text-green-500'
                }`}>
                  {order.status === 'pending' ? 'পেন্ডিং' : 'ডেলিভার্ড'}
                </span>
                <span className="text-stone-500 text-xs flex items-center gap-1 font-bold"><Clock size={12}/> {order.date}</span>
                <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/10 text-stone-300`}>
                  via {order.platform}
                </span>
              </div>
              
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-2">
                   <h3 className="text-2xl font-bold text-white">{order.customerName}</h3>
                   <p className="text-stone-400 font-medium">{order.customerPhone}</p>
                </div>
                <div className="p-6 rounded-2xl bg-black/40 border border-white/5 min-w-[250px]">
                  <p className="text-xs text-stone-500 uppercase font-bold mb-1 tracking-widest">গিফট আইটেম</p>
                  <p className="text-lg font-bold text-white leading-tight mb-2">{order.productName}</p>
                  <p className="text-xl font-bold text-amber-500">৳{order.total}</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col gap-3 w-full md:w-auto">
              {order.status === 'pending' ? (
                <button 
                  onClick={() => updateStatus(order.id, 'delivered')}
                  className="flex items-center justify-center gap-3 px-8 py-4 bg-green-600 text-white font-bold rounded-2xl hover:bg-green-500 shadow-xl transition-all"
                >
                  <CheckCircle size={20} /> ডেলিভার্ড মার্ক
                </button>
              ) : (
                <button 
                  onClick={() => updateStatus(order.id, 'pending')}
                  className="px-8 py-4 bg-white/5 text-stone-400 font-bold rounded-2xl hover:bg-white/10"
                >
                  পেন্ডিং এ সরান
                </button>
              )}
              <div className="flex gap-3">
                <a 
                  href={order.platform === 'whatsapp' ? `https://wa.me/${order.customerPhone}` : 'https://m.me/emnigifts'} 
                  target="_blank"
                  className="flex-1 flex items-center justify-center gap-2 p-4 bg-white/5 text-stone-300 rounded-2xl hover:bg-white/10 transition-all font-bold text-xs"
                >
                  <ExternalLink size={16} /> যোগাযোগ
                </a>
                <button 
                  onClick={() => { if(confirm('ডিলিট?')) setOrders(orders.filter((o:any)=>o.id !== order.id))} }
                  className="p-4 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-32 glass rounded-[3rem] border border-dashed border-white/10">
            <ShoppingCart size={48} className="mx-auto mb-6 text-stone-700" />
            <p className="text-stone-500 text-xl font-medium">কোনো অর্ডার পাওয়া যায়নি</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
