import React, { useState } from 'react';

const Contact = () => {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            {/* Breadcrumb (optional) */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                <span>Home</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-[#2B5F3A] font-medium">Contact</span>
            </div>

            {/* Header Section */}
            <div className="text-center mb-10">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                    Get in Touch with{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A]">
                        Thierry
                    </span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Founder of Tkea237  Your trusted partner for Korean electronics in Africa
                </p>
            </div>

            {/* Main Contact Card */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                    {/* Left Side - Profile & Quick Info */}
                    <div className="lg:col-span-1 bg-gradient-to-b from-[#2B5F3A] to-[#4A8E5A] p-8 text-white">
                        <div className="sticky top-24 space-y-6">
                            {/* Profile Image with glow effect */}
                            <div className="relative inline-block">
                                <div className="absolute inset-0 bg-white/30 rounded-full blur-xl"></div>
                                <img 
                                    src="/assets/TKEAA.png" 
                                    alt="Thierry Mboutcheka" 
                                    className="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl mx-auto lg:mx-0"
                                />
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold mb-1">Thierry Mboutcheka</h2>
                                <p className="text-white/80 text-sm">Founder & CEO, Tkea237</p>
                            </div>

                            {/* Quick Stats */}
                            <div className="space-y-3 pt-4 border-t border-white/20">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/10 rounded-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/60">Response Time</p>
                                        <p className="text-sm font-medium">Within 24 hours</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/10 rounded-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l2-2m-2 2l2 2m-2-2v6m12-6l2-2m0 0l2-2m-2 2l2 2m-2-2v6M9 6h6M9 12h6M9 18h6" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-white/60">Languages</p>
                                        <p className="text-sm font-medium">English, French, Korean</p>
                                    </div>
                                </div>
                            </div>

                            {/* Business Hours */}
                            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                                <h3 className="font-semibold mb-2 flex items-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Business Hours
                                </h3>
                                <p className="text-sm text-white/80">Mon–Sat, 09:00–18:00 (KST)</p>
                                <p className="text-xs text-white/60 mt-1">* WhatsApp recommended for quickest replies</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Contact Form & Info */}
                    <div className="lg:col-span-2 p-8">
                        {/* Introduction */}
                        <div className="mb-8">
                            <p className="text-gray-600 leading-relaxed">
                                Hello! I'm Thierry Mboutcheka, founder of Tkea237. We specialize in importing authentic 
                                Korean electronics and ensuring safe delivery to customers across Africa, with a special 
                                focus on Cameroon.
                            </p>
                        </div>

                        {/* Contact Methods Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                            {/* Phone Card */}
                            <div className="group bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 border border-gray-200 hover:border-[#2B5F3A] hover:shadow-lg transition-all duration-300">
                                <div className="flex items-start gap-3">
                                    <div className="p-3 bg-[#E8F0E9] rounded-xl group-hover:bg-[#2B5F3A] group-hover:text-white transition-all duration-300">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
                                        <a href="tel:+821068879685" className="text-[#2B5F3A] font-medium hover:underline block mb-2">
                                            +82 10 6887 9685
                                        </a>
                                        <button 
                                            onClick={() => copyToClipboard('+821068879685')}
                                            className="text-xs text-gray-500 hover:text-[#2B5F3A] flex items-center gap-1 transition-colors"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                            </svg>
                                            {copied ? 'Copied!' : 'Copy number'}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* WhatsApp Card */}
                            <div className="group bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 border border-gray-200 hover:border-[#25D366] hover:shadow-lg transition-all duration-300">
                                <div className="flex items-start gap-3">
                                    <div className="p-3 bg-[#E8F0E9] rounded-xl group-hover:bg-[#25D366] group-hover:text-white transition-all duration-300">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-800 mb-1">WhatsApp</h3>
                                        <p className="text-xs text-gray-500 mb-2">Fastest way to reach me</p>
                                        <a 
                                            href="https://wa.me/821068879685?text=Hello%20Thierry%2C%20I%27m%20interested%20in%20your%20products." 
                                            target="_blank" 
                                            rel="noreferrer" 
                                            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-xl hover:bg-[#128C7E] transition-all duration-300 text-sm font-medium"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                            </svg>
                                            Message on WhatsApp
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Support Topics */}
                        <div className="mb-8">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Common Support Topics
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {[
                                    { icon: '📦', title: 'Order & Tracking', desc: 'Check your order status' },
                                    { icon: '🚢', title: 'Shipping & Customs', desc: 'Delivery to your country' },
                                    { icon: '🛡️', title: 'Warranty & Returns', desc: 'Peace of mind guarantee' },
                                    { icon: '🔍', title: 'Product Sourcing', desc: 'Find specific Korean tech' }
                                ].map((topic, idx) => (
                                    <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl hover:bg-[#E8F0E9] transition-colors">
                                        <span className="text-xl">{topic.icon}</span>
                                        <div>
                                            <h4 className="font-medium text-gray-800 text-sm">{topic.title}</h4>
                                            <p className="text-xs text-gray-500">{topic.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Contact Form (optional enhancement) */}
                        <div className="bg-gray-50 rounded-xl p-6">
                            <h3 className="font-semibold text-gray-800 mb-4">Or send a quick message</h3>
                            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <input 
                                        type="text" 
                                        placeholder="Your Name" 
                                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2B5F3A]/20 focus:border-[#2B5F3A] transition-all"
                                    />
                                    <input 
                                        type="email" 
                                        placeholder="Your Email" 
                                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2B5F3A]/20 focus:border-[#2B5F3A] transition-all"
                                    />
                                </div>
                                <select className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2B5F3A]/20 focus:border-[#2B5F3A] transition-all">
                                    <option>Select inquiry type</option>
                                    <option>Order Question</option>
                                    <option>Shipping Quote</option>
                                    <option>Product Information</option>
                                    <option>Partnership</option>
                                </select>
                                <textarea 
                                    rows="4" 
                                    placeholder="Your message..." 
                                    className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2B5F3A]/20 focus:border-[#2B5F3A] transition-all"
                                ></textarea>
                                <button 
                                    type="submit" 
                                    className="w-full bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white py-3 rounded-xl hover:from-[#1E4A2A] hover:to-[#3D7A4A] transition-all duration-300 font-medium shadow-md hover:shadow-xl transform hover:-translate-y-1"
                                >
                                    Send Message
                                </button>
                            </form>
                            <p className="text-xs text-gray-400 mt-3 text-center">
                                * For fastest response, please use WhatsApp
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Map or Additional Info */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
                    <div className="p-2 bg-[#E8F0E9] rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l2-2m-2 2l2 2m-2-2v6m12-6l2-2m0 0l2-2m-2 2l2 2m-2-2v6M9 6h6M9 12h6M9 18h6" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Based in</p>
                        <p className="font-medium text-gray-800">South Korea</p>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
                    <div className="p-2 bg-[#E8F0E9] rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Serving</p>
                        <p className="font-medium text-gray-800">Africa & Cameroon</p>
                    </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3">
                    <div className="p-2 bg-[#E8F0E9] rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Established</p>
                        <p className="font-medium text-gray-800">Since 2023</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;