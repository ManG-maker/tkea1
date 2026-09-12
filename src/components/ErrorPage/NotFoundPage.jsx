import { Link } from 'react-router-dom';
import { Ghost, Home, ArrowLeft, Search } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function NotFoundPage() {
    const [countdown, setCountdown] = useState(10);
    const [showSearch, setShowSearch] = useState(false);

    // Auto-redirect countdown
    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    window.location.href = '/';
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // Suggested pages
    const suggestions = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Products', path: '/products', icon: Search },
        { name: 'Contact', path: '/contact', icon: null },
        { name: 'Q&A', path: '/q-and-a', icon: null },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center px-4 py-12">
            <div className="max-w-2xl w-full">
                {/* Main Card */}
                <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                    {/* Decorative top bar */}
                    <div className="h-2 bg-gradient-to-r from-[#2B5F3A] via-[#4A8E5A] to-[#2B5F3A]"></div>
                    
                    <div className="p-8 sm:p-12 text-center">
                        {/* Animated Ghost */}
                        <div className="relative mb-8">
                            <div className="absolute inset-0 bg-[#2B5F3A]/5 rounded-full blur-3xl animate-pulse"></div>
                            <div className="relative flex justify-center animate-float">
                                <div className="relative">
                                    <Ghost className="w-28 h-28 text-[#2B5F3A] opacity-20" />
                                    <Ghost className="w-24 h-24 text-[#2B5F3A] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                                </div>
                            </div>
                        </div>

                        {/* Error Code */}
                        <h1 className="text-8xl sm:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] mb-4">
                            404
                        </h1>

                        {/* Error Message */}
                        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-3">
                            Page Not Found
                        </h2>
                        
                        <p className="text-gray-600 mb-6 max-w-md mx-auto">
                            Oops! The page you're looking for doesn't exist or has been moved to a new location.
                        </p>

                        {/* Countdown Message */}
                        <div className="bg-[#E8F0E9] rounded-xl p-4 mb-8 inline-block mx-auto">
                            <p className="text-[#2B5F3A] flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>Redirecting to home in <span className="font-bold">{countdown}</span> seconds</span>
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                            <Link
                                to="/"
                                className="group inline-flex items-center justify-center gap-2 px-6 py-3 
                                         bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white font-medium 
                                         rounded-xl hover:from-[#1E4A2A] hover:to-[#3D7A4A] 
                                         transition-all duration-300 shadow-md hover:shadow-xl 
                                         transform hover:-translate-y-1"
                            >
                                <Home className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                <span>Go Home</span>
                            </Link>
                            
                            <button
                                onClick={() => window.history.back()}
                                className="group inline-flex items-center justify-center gap-2 px-6 py-3 
                                         bg-white border-2 border-gray-200 text-gray-700 font-medium 
                                         rounded-xl hover:border-[#2B5F3A] hover:text-[#2B5F3A] 
                                         transition-all duration-300 hover:shadow-lg"
                            >
                                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                                <span>Go Back</span>
                            </button>
                        </div>

                        {/* Toggle Search Suggestions */}
                        <button
                            onClick={() => setShowSearch(!showSearch)}
                            className="text-sm text-gray-500 hover:text-[#2B5F3A] transition-colors 
                                     flex items-center gap-1 mx-auto"
                        >
                            <span>Looking for something?</span>
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                className={`h-4 w-4 transition-transform duration-200 ${showSearch ? 'rotate-180' : ''}`} 
                                fill="none" 
                                viewBox="0 0 24 24" 
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        {/* Search Suggestions */}
                        {showSearch && (
                            <div className="mt-6 pt-6 border-t border-gray-100 animate-fade-in">
                                <h3 className="text-sm font-medium text-gray-700 mb-4">
                                    You might be looking for:
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {suggestions.map((item, index) => (
                                        <Link
                                            key={item.name}
                                            to={item.path}
                                            className="px-4 py-2 bg-gray-50 hover:bg-[#E8F0E9] 
                                                     text-gray-600 hover:text-[#2B5F3A] 
                                                     rounded-xl transition-all duration-200
                                                     flex items-center justify-center gap-2
                                                     text-sm font-medium"
                                            style={{ animationDelay: `${index * 100}ms` }}
                                        >
                                            {item.icon && <item.icon className="w-4 h-4" />}
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Help Section */}
                <div className="mt-8 text-center">
                    <p className="text-sm text-gray-500">
                        Need assistance?{' '}
                        <Link to="/contact" className="text-[#2B5F3A] hover:underline font-medium">
                            Contact Support
                        </Link>
                        {' '}or{' '}
                        <Link to="/q-and-a" className="text-[#2B5F3A] hover:underline font-medium">
                            Visit Q&A
                        </Link>
                    </p>
                </div>
            </div>

            {/* Add custom animations */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                .animate-float {
                    animation: float 4s ease-in-out infinite;
                }
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in {
                    animation: fadeIn 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
}