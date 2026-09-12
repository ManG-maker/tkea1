import { useNavigate, NavLink } from 'react-router-dom';
import Home from '../HomePage/Home';
import { useState, useEffect } from 'react';

const Hero = () => {
    const navigate = useNavigate();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <>
            {/* Hero Section with TKEA logo-matched green */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#2B5F3A] via-[#3D7A4A] to-[#4A8E5A] pt-16 pb-32 lg:pt-24 lg:pb-40">
                {/* Animated background shapes */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#2B5F3A]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>

                <div className="relative max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    {/* Animated content */}
                    <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        {/* Badge */}
                        <span className="inline-block px-4 py-1 mb-6 text-sm font-semibold text-[#E8F0E9] bg-white/20 backdrop-blur-sm rounded-full">
                             Direct from Korea to Cameroon
                        </span>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Korean tech, shipped securely 
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#E8F0E9] to-[#C0DEC5]">
                                to Africa & Cameroon
                            </span>
                        </h1>
                        
                        <p className="text-lg sm:text-xl text-[#E8F0E9] mb-8 max-w-2xl mx-auto leading-relaxed">
                            Authentic devices, carefully sourced from Korea and delivered safely 
                            to your doorstep via Tkea237.
                        </p>

                        {/* CTA Buttons - refined with TKEA green accents */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="group relative px-8 py-3 bg-white text-[#2B5F3A] font-semibold rounded-full 
                                         hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300
                                         focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#2B5F3A]"
                            >
                                <span className="relative z-10">Shop Now</span>
                                <span className="absolute inset-0 bg-gradient-to-r from-[#E8F0E9] to-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                            </button>
                            
                            <NavLink to="/category/mobiles-tablets" className="inline-block">
                                <button className="group px-8 py-3 bg-transparent border-2 border-white/30 text-white font-semibold 
                                                 rounded-full hover:bg-white/10 hover:border-white/50 
                                                 transform hover:-translate-y-1 transition-all duration-300
                                                 backdrop-blur-sm">
                                    Shop Mobiles
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </NavLink>
                        </div>
                    </div>

                    {/* Image Card - refined with floating animation */}
                    <div className={`mt-16 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="relative inline-block animate-float">
                            <div className="absolute inset-0 bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] rounded-3xl blur-2xl opacity-30"></div>
                            <div className="relative p-2 bg-white/10 backdrop-blur-sm rounded-3xl shadow-2xl">
                                <img 
                                    src="/assets/banner.jpg" 
                                    alt="Latest Korean tech gadgets display" 
                                    className="rounded-2xl w-full max-w-5xl object-cover shadow-xl"
                                    loading="eager"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits strip - refined with TKEA green accents */}
            <div className="relative max-w-7xl mx-auto -mt-20 px-4 sm:px-6 lg:px-8 z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Trusted Imports Card */}
                    <div className="group bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 
                                  transform hover:-translate-y-2 transition-all duration-300
                                  border border-white/20 hover:shadow-2xl">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                                <div className="p-3 bg-gradient-to-br from-[#E8F0E9] to-[#C0DEC5] rounded-xl 
                                              group-hover:scale-110 transition-transform duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z" />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Trusted Korean imports</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    Genuine devices sourced and verified directly from Korea
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Secure Shipping Card */}
                    <div className="group bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 
                                  transform hover:-translate-y-2 transition-all duration-300
                                  border border-white/20 hover:shadow-2xl">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                                <div className="p-3 bg-gradient-to-br from-[#E8F0E9] to-[#C0DEC5] rounded-xl 
                                              group-hover:scale-110 transition-transform duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Secure shipping</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    Sealed packaging for safe delivery to Cameroon
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Easy Support Card */}
                    <div className="group bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 
                                  transform hover:-translate-y-2 transition-all duration-300
                                  border border-white/20 hover:shadow-2xl sm:col-span-2 lg:col-span-1">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                                <div className="p-3 bg-gradient-to-br from-[#E8F0E9] to-[#C0DEC5] rounded-xl 
                                              group-hover:scale-110 transition-transform duration-300">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7h18M12 3v4m-9 8h18M12 13v8" />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Easy support</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    Local assistance and returns through Tkea237
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Products Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Upgrade Your Tech Accessorize with{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A]">
                            Gadget Heaven Accessories
                        </span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Discover our curated collection of premium gadgets and accessories
                    </p>
                </div>
                
                <div className="relative">
                    <Home />
                </div>
            </div>

            {/* Add custom animations */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
            `}</style>
        </>
    );
};

export default Hero;