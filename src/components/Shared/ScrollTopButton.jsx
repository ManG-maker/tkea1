import React, { useEffect, useState } from 'react';

const ScrollTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };
    
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed right-6 bottom-20 z-50 
                 w-12 h-12 rounded-full 
                 bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] 
                 hover:from-[#1E4A2A] hover:to-[#3D7A4A] 
                 shadow-lg hover:shadow-xl 
                 transform hover:scale-110 
                 transition-all duration-300 
                 flex items-center justify-center
                 focus:outline-none focus:ring-2 focus:ring-[#2B5F3A] focus:ring-offset-2
                 group"
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-5 w-5 text-white transform group-hover:-translate-y-1 transition-transform duration-300" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
      
      {/* Pulse effect */}
      <span className="absolute inset-0 rounded-full bg-[#2B5F3A] animate-ping opacity-20"></span>
    </button>
  );
};

export default ScrollTopButton;