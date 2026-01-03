
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Product, CartItem, ThemeMode, Category, Order } from './types';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from './constants';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingHearts from './components/FloatingHearts';
import CustomCursor from './components/CustomCursor';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    return (localStorage.getItem('emni_theme') as ThemeMode) || 'dark';
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('emni_admin_session') === 'true';
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('emni_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('emni_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('emni_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('emni_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('emni_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('emni_products', JSON.stringify(products));
    localStorage.setItem('emni_categories', JSON.stringify(categories));
    localStorage.setItem('emni_orders', JSON.stringify(orders));
    localStorage.setItem('emni_cart', JSON.stringify(cart));
  }, [products, categories, orders, cart]);

  const onAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const logOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  const themeClass = theme === 'romantic' ? 'theme-romantic' : (theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black');

  return (
    <Router>
      <ScrollToTop />
      <div className={`min-h-screen transition-all duration-700 ${themeClass}`}>
        <CustomCursor theme={theme} />
        <FloatingHearts theme={theme} />
        
        <Navbar 
          theme={theme} 
          setTheme={setTheme} 
          cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
        />
        
        <main className="relative z-10">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<PageWrapper><Home theme={theme} onAddToCart={onAddToCart} products={products} categories={categories} /></PageWrapper>} />
              <Route path="/shop" element={<PageWrapper><Shop theme={theme} onAddToCart={onAddToCart} products={products} categories={categories} /></PageWrapper>} />
              <Route path="/product/:id" element={<PageWrapper><ProductDetail theme={theme} onAddToCart={onAddToCart} products={products} logOrder={logOrder} /></PageWrapper>} />
              <Route path="/cart" element={<PageWrapper><Cart cart={cart} isDarkMode={theme !== 'light'} updateQuantity={updateQuantity} removeFromCart={removeFromCart} /></PageWrapper>} />
              <Route path="/checkout" element={<PageWrapper><Checkout isDarkMode={theme !== 'light'} clearCart={clearCart} /></PageWrapper>} />
              <Route path="/about" element={<PageWrapper><About isDarkMode={theme !== 'light'} /></PageWrapper>} />
              <Route path="/contact" element={<PageWrapper><Contact isDarkMode={theme !== 'light'} /></PageWrapper>} />
              
              <Route path="/login" element={<Login setIsAdmin={setIsAdmin} />} />
              <Route 
                path="/admin/*" 
                element={isAdmin ? <AdminDashboard products={products} setProducts={setProducts} categories={categories} setCategories={setCategories} orders={orders} setOrders={setOrders} /> : <Navigate to="/login" />} 
              />
            </Routes>
          </AnimatePresence>
        </main>
        
        <Footer isDarkMode={theme !== 'light'} />

        {/* Floating WhatsApp CTA */}
        <motion.a
          href="https://wa.me/8801306060198"
          target="_blank"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          className="fixed bottom-10 right-10 z-[200] bg-[#25D366] p-5 rounded-full shadow-2xl flex items-center justify-center text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 448 512">
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.7 17.7 68.9 27.1 106.1 27.1h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.6-30.6-38.2-3.2-5.6-.3-8.6 2.4-11.4 2.5-2.5 5.6-6.5 8.3-9.7 2.8-3.3 3.7-5.6 5.6-9.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.7 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
          </svg>
        </motion.a>
      </div>
    </Router>
  );
};

export default App;
