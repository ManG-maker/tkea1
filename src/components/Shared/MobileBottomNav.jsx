import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MobileBottomNav = () => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  const goHome = () => navigate('/');
  const goContact = () => navigate('/contact');
  const goBack = () => (window.history.length > 1 ? navigate(-1) : navigate('/'));
  const goForward = () => navigate(1);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const threshold = 120; // show when within 120px of bottom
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

  if (!visible) return null;

  return (
    <nav className="lg:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 w-11/12 max-w-md bg-white/95 backdrop-blur-md border border-gray-200 rounded-full shadow-lg">
      <div className="flex items-center justify-between px-3 py-2">
        <button onClick={goHome} aria-label="Home" className="flex-1 flex items-center justify-center p-2 hover:bg-gray-100 rounded-full transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M13 5v6h6" />
          </svg>
        </button>

        <div className="flex-1 flex items-center justify-center gap-2">
          <button onClick={goBack} aria-label="Back" className="p-2 hover:bg-gray-100 rounded-full transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button onClick={goForward} aria-label="Forward" className="p-2 hover:bg-gray-100 rounded-full transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <button onClick={goContact} aria-label="Contact" className="flex-1 flex items-center justify-center p-2 hover:bg-gray-100 rounded-full transition">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default MobileBottomNav;
