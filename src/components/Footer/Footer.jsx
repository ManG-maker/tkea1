import React from 'react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
    const year = new Date().getFullYear();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative bg-gradient-to-b from-gray-50 to-white border-t border-gray-200 mt-16 pt-12 pb-6">
            {/* Decorative top line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2B5F3A] via-[#4A8E5A] to-[#2B5F3A]"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    
                    {/* Founder Info - Refined */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="absolute inset-0 bg-[#2B5F3A]/20 rounded-full blur-md"></div>
                                <img 
                                    src="/assets/TKEAA.png" 
                                    alt="Tkea Logo" 
                                    className="relative w-16 h-16 rounded-xl object-cover shadow-lg border-2 border-white"
                                />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800 text-lg">Thierry Mboutcheka</h3>
                                <p className="text-sm text-gray-500">Founder</p>
                                <p className="text-xs text-[#2B5F3A] font-medium">Korean imports to Cameroon</p>
                            </div>
                        </div>
                        
                        <div className="space-y-2 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <a 
                                href="tel:+821068879685" 
                                className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#2B5F3A] transition-colors group"
                            >
                                <div className="p-2 bg-[#E8F0E9] rounded-lg group-hover:bg-[#2B5F3A] group-hover:text-white transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <span>+82 10 6887 9685</span>
                            </a>
                            
                            <a 
                                href="https://wa.me/821068879685" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#2B5F3A] transition-colors group"
                            >
                                <div className="p-2 bg-[#E8F0E9] rounded-lg group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                    </svg>
                                </div>
                                <span>WhatsApp</span>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links - Refined */}
                    <div className="lg:col-span-2">
                        <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Quick Links
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {[
                                { to: "/", label: "Home" },
                                { to: "/category/mobiles-tablets", label: "Mobiles & Tablets" },
                                { to: "/category/televisions", label: "Televisions" },
                                { to: "/category/laptops", label: "Laptops" },
                                { to: "/category/washing-machines", label: "Washing Machines" },
                                { to: "/category/home-appliances", label: "Home Appliances" },
                                { to: "/category/kitchen-appliances", label: "Kitchen Appliances" },
                                { to: "/category/camera", label: "Camera" },
                                { to: "/category/accessories", label: "Accessories" },
                                { to: "/contact", label: "Contact" },
                                { to: "/q-and-a", label: "Q&A" },
                                { to: "/terms", label: "Terms" },
                                { to: "/privacy", label: "Privacy" }
                            ].map((link) => (
                                <NavLink 
                                    key={link.to}
                                    to={link.to} 
                                    className={({ isActive }) => 
                                        `text-sm transition-all duration-200 hover:translate-x-1 inline-block
                                        ${isActive 
                                            ? 'text-[#2B5F3A] font-medium' 
                                            : 'text-gray-600 hover:text-[#2B5F3A]'
                                        }`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            ))}
                        </div>
                    </div>

                    {/* Support Info - Refined */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                            Support
                        </h4>
                        
                        <div className="bg-gradient-to-br from-[#E8F0E9] to-white rounded-xl p-5 shadow-sm border border-[#2B5F3A]/10">
                            <p className="text-sm text-gray-600 leading-relaxed">
                                We ship Korean tech to African customers, with local support focused on Cameroon.
                            </p>
                            <div className="mt-4 pt-4 border-t border-[#2B5F3A]/10">
                                <div className="flex items-start gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#2B5F3A] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <p className="text-xs text-gray-500">
                                        Business hours: Mon–Sat, 09:00–18:00 (KST)
                                    </p>
                                </div>
                                <div className="mt-2 flex items-start gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#2B5F3A] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <p className="text-xs text-gray-500">
                                        For quickest response, contact us on WhatsApp
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar - Refined */}
                <div className="mt-12 pt-6 border-t border-gray-200">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <img 
                                src="/assets/TKEA.png" 
                                alt="Tkea" 
                                className="h-8 w-auto opacity-75 hover:opacity-100 transition-opacity"
                            />
                            <p className="text-xs text-gray-500">
                                © {year} Tkea237. All rights reserved.
                            </p>
                        </div>

                        <div className="flex items-center gap-4">
                            {/* Payment Methods */}
                            <div className="flex items-center gap-2 text-gray-400">
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                                </svg>
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                                </svg>
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                                </svg>
                            </div>
                            
                            <button 
                                onClick={scrollToTop}
                                className="group flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:border-[#2B5F3A] hover:text-[#2B5F3A] transition-all duration-300 hover:shadow-md"
                                aria-label="Back to top"
                            >
                                <span>Back to top</span>
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    className="h-4 w-4 group-hover:-translate-y-1 transition-transform duration-300" 
                                    fill="none" 
                                    viewBox="0 0 24 24" 
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex justify-center sm:justify-start gap-4 mt-4">
                        <a href="#" className="text-gray-400 hover:text-[#2B5F3A] transition-colors">
                            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                        </a>
                        <a href="#" className="text-gray-400 hover:text-[#2B5F3A] transition-colors">
                            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.104c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.523-3.354 13.89 13.89 0 001.563-5.838c0-.21-.005-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                            </svg>
                        </a>
                        <a href="#" className="text-gray-400 hover:text-[#2B5F3A] transition-colors">
                            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.205 11.387.6.113.82-.26.82-.58 0-.287-.01-1.05-.015-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.39-1.335-1.76-1.335-1.76-1.09-.746.082-.73.082-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.306.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.3-.535-1.52.117-3.16 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.29-1.552 3.297-1.23 3.297-1.23.653 1.64.24 2.86.118 3.16.768.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.62-5.476 5.92.43.37.824 1.102.824 2.22 0 1.602-.015 2.894-.015 3.287 0 .322.216.698.83.578C20.565 21.795 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;