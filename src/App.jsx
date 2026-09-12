import { useState, useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// lazy‑load pages to split the bundle and avoid downloading everything on initial render
const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const Details = lazy(() => import('./pages/Details'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const QandA = lazy(() => import('./pages/QandA'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));
const NotFound = lazy(() => import('./pages/NotFound'));

import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  // Simulate initial loading
  useEffect(() => {
    // quick fade; keep for a very small splash effect but don't block
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Cart functions
  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product_id === product.product_id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product_id === product.product_id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.product_id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product_id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist functions
  const addToWishlist = (product) => {
    setWishlist(prev => {
      if (!prev.find(item => item.product_id === product.product_id)) {
        return [...prev, product];
      }
      return prev;
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist(prev => prev.filter(item => item.product_id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E8F0E9] to-white">
        <div className="text-center">
          <div className="relative">
            {/* Animated Logo */}
            <div className="absolute inset-0 bg-[#2B5F3A]/20 rounded-full blur-xl animate-pulse"></div>
            <img 
              src="/assets/TKEA.png" 
              alt="Tkea Logo" 
              className="relative w-24 h-24 mx-auto mb-4 animate-bounce"
            />
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="w-3 h-3 bg-[#2B5F3A] rounded-full animate-pulse"></div>
            <div className="w-3 h-3 bg-[#2B5F3A] rounded-full animate-pulse delay-150"></div>
            <div className="w-3 h-3 bg-[#2B5F3A] rounded-full animate-pulse delay-300"></div>
          </div>
          <p className="mt-4 text-gray-600 font-medium">Loading Tkea237...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-white">
      {/* Navbar */}
      <Navbar 
        cartCount={cartCount} 
        cartTotal={cartTotal}
        cart={cart}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Suspense fallback will display until the lazily-loaded page component is ready */}
        <Suspense fallback={<div className="p-8 text-center">Loading…</div>}>
          <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />
            
            {/* Products */}
            <Route path="/products" element={<Products />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/details/:product_id" element={<Details addToCart={addToCart} />} />
            
            {/* Info Pages */}
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/q-and-a" element={<QandA />} />
            
            {/* User Pages */}
            <Route path="/dashboard" element={<Dashboard 
              cart={cart}
              cartTotal={cartTotal}
              cartCount={cartCount}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
              clearCart={clearCart}
            />} />
            <Route path="/profile" element={<Profile 
              wishlist={wishlist}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
            />} />
            
            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Cart Button for Mobile */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 right-6 lg:hidden z-50">
          <button 
            onClick={() => window.location.href = '/dashboard'}
            className="bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white p-4 rounded-full shadow-2xl hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center relative"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          </button>
        </div>
      )}

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 left-6 bg-white border-2 border-gray-200 text-gray-600 p-3 rounded-full shadow-lg hover:border-[#2B5F3A] hover:text-[#2B5F3A] transition-all duration-300 z-50 hidden lg:block"
        aria-label="Back to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}

export default App;
