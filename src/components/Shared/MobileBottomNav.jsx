import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const MobileBottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [visible, setVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(null);

  const goHome = () => navigate('/');
  const goContact = () => navigate('/contact');
  const goBack = () => (window.history.length > 1 ? navigate(-1) : navigate('/'));
  const goForward = () => navigate(1);
  const goToCart = () => navigate('/dashboard');
  const goToProducts = () => navigate('/products');

  // Show navigation near bottom of page
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const threshold = 150; // show when within 150px of bottom
      setVisible(windowHeight + scrollTop >= docHeight - threshold);
    };
    
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Don't show on certain pages
  const hiddenPaths = ['/dashboard', '/profile', '/checkout'];
  if (hiddenPaths.includes(location.pathname)) return null;

  if (!visible) return null;

  return (
    <nav className="lg:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] max-w-md">
      {/* Main Navigation Bar */}
      <div className="relative bg-white/95 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-2xl shadow-black/10">
        <div className="flex items-center justify-between px-2 py-1.5">
          
          {/* Home Button */}
          <button 
            onClick={goHome} 
            aria-label="Home" 
            className="relative flex-1 flex items-center justify-center p-2 hover:bg-[#E8F0E9] rounded-xl transition-all duration-200 group"
            onMouseEnter={() => setShowTooltip('home')}
            onMouseLeave={() => setShowTooltip(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            {showTooltip === 'home' && (
              <span className="absolute -top-8 bg-gray-800 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap">
                Home
              </span>
            )}
          </button>

          {/* Products Button */}
          <button 
            onClick={goToProducts} 
            aria-label="Products" 
            className="relative flex-1 flex items-center justify-center p-2 hover:bg-[#E8F0E9] rounded-xl transition-all duration-200 group"
            onMouseEnter={() => setShowTooltip('products')}
            onMouseLeave={() => setShowTooltip(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            {showTooltip === 'products' && (
              <span className="absolute -top-8 bg-gray-800 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap">
                Products
              </span>
            )}
          </button>

          {/* Navigation Controls - Back/Forward */}
          <div className="flex-1 flex items-center justify-center gap-1">
            <button 
              onClick={goBack} 
              aria-label="Back" 
              className="relative p-2 hover:bg-[#E8F0E9] rounded-xl transition-all duration-200 group"
              onMouseEnter={() => setShowTooltip('back')}
              onMouseLeave={() => setShowTooltip(null)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              {showTooltip === 'back' && (
                <span className="absolute -top-8 bg-gray-800 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap">
                  Back
                </span>
              )}
            </button>

            <button 
              onClick={goForward} 
              aria-label="Forward" 
              className="relative p-2 hover:bg-[#E8F0E9] rounded-xl transition-all duration-200 group"
              onMouseEnter={() => setShowTooltip('forward')}
              onMouseLeave={() => setShowTooltip(null)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
              {showTooltip === 'forward' && (
                <span className="absolute -top-8 bg-gray-800 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap">
                  Forward
                </span>
              )}
            </button>
          </div>

          {/* Cart Button */}
          <button 
            onClick={goToCart} 
            aria-label="Cart" 
            className="relative flex-1 flex items-center justify-center p-2 hover:bg-[#E8F0E9] rounded-xl transition-all duration-200 group"
            onMouseEnter={() => setShowTooltip('cart')}
            onMouseLeave={() => setShowTooltip(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {showTooltip === 'cart' && (
              <span className="absolute -top-8 bg-gray-800 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap">
                Cart
              </span>
            )}
          </button>

          {/* Contact Button */}
          <button 
            onClick={goContact} 
            aria-label="Contact" 
            className="relative flex-1 flex items-center justify-center p-2 hover:bg-[#E8F0E9] rounded-xl transition-all duration-200 group"
            onMouseEnter={() => setShowTooltip('contact')}
            onMouseLeave={() => setShowTooltip(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            {showTooltip === 'contact' && (
              <span className="absolute -top-8 bg-gray-800 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap">
                Contact
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Gesture Hint */}
      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800/80 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm whitespace-nowrap animate-pulse">
        <span className="flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
          Quick navigation
        </span>
      </div>
    </nav>
  );
};

export default MobileBottomNav;