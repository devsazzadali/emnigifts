
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User } from 'lucide-react';
import { motion } from 'framer-motion';

interface LoginProps {
  setIsAdmin: (val: boolean) => void;
}

const Login: React.FC<LoginProps> = ({ setIsAdmin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock auth for demonstration
    if (password === 'admin123') {
      localStorage.setItem('emni_admin_session', 'true');
      setIsAdmin(true);
      navigate('/admin');
    } else {
      setError('ভুল পাসওয়ার্ড, আবার চেষ্টা করুন।');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-8 rounded-3xl glass border border-white/10"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-serif-title mb-2">অ্যাডমিন লগইন</h1>
          <p className="text-stone-400">ড্যাশবোর্ডে প্রবেশের জন্য পাসওয়ার্ড দিন</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-stone-300">ইউজারনেম</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" size={18} />
              <input 
                disabled 
                value="admin" 
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-black/40 border border-white/10 text-stone-400 cursor-not-allowed" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-stone-300">পাসওয়ার্ড</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" size={18} />
              <input 
                type="password" 
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-black/40 border border-white/10 focus:border-amber-500 outline-none transition-all" 
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button 
            type="submit"
            className="w-full py-4 bg-[#A80301] text-white font-bold rounded-xl hover:bg-[#8e0201] transition-all shadow-xl"
          >
            প্রবেশ করুন
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
