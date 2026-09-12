import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Privacy = () => {
    const [activeSection, setActiveSection] = useState(null);
    const lastUpdated = "March 1, 2026";

    const sections = [
        {
            id: 'collection',
            title: 'Information We Collect',
            icon: '📋',
            content: 'We collect information you provide when you place orders or contact us, including name, email, phone number, and shipping address. We also automatically collect technical data such as IP address, browser type, and device information to help operate and improve the site.'
        },
        {
            id: 'usage',
            title: 'How We Use Your Data',
            icon: '🔍',
            content: 'Your data is used to process orders, provide customer support (including WhatsApp communication), estimate shipping costs and delivery times, and improve our services. We do not sell or share personal data with third parties except where necessary for shipping partners or legal compliance.'
        },
        {
            id: 'messaging',
            title: 'Messaging & WhatsApp',
            icon: '💬',
            content: 'When you message Thierry on WhatsApp, you may provide information that is stored in your chat history on WhatsApp. Tkea237 does not access WhatsApp private logs or message content. Please avoid sharing sensitive personal information unless absolutely necessary for order processing.'
        },
        {
            id: 'cookies',
            title: 'Cookies & Analytics',
            icon: '🍪',
            content: 'We may use cookies and analytics tools (such as Google Analytics) to measure site usage, understand user behavior, and improve the user experience. You can disable cookies in your browser settings, although some features of the site may be affected. By using our site, you consent to our use of cookies.'
        },
        {
            id: 'security',
            title: 'Data Security',
            icon: '🔒',
            content: 'We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.'
        },
        {
            id: 'rights',
            title: 'Your Rights',
            icon: '⚖️',
            content: 'You have the right to access, correct, or delete your personal information. You may also object to or restrict certain processing of your data. To exercise these rights, please contact us using the information below. We will respond to your request within a reasonable timeframe.'
        },
        {
            id: 'changes',
            title: 'Changes to This Policy',
            icon: '📝',
            content: 'We may update this Privacy Policy from time to time to reflect changes in our practices or for legal reasons. We will notify you of any material changes by posting the new policy on this page with an updated effective date. We encourage you to review this policy periodically.'
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                <NavLink to="/" className="hover:text-[#2B5F3A] transition-colors">
                    Home
                </NavLink>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-[#2B5F3A] font-medium">Privacy Policy</span>
            </nav>

            {/* Header */}
            <div className="text-center mb-10">
                <div className="inline-block p-3 bg-[#E8F0E9] rounded-2xl mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                    Privacy{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A]">
                        Policy
                    </span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    How we collect, use, and protect your information
                </p>
                <div className="mt-2 text-sm text-gray-500">
                    Last updated: {lastUpdated}
                </div>
            </div>

            {/* Main Content - Two Column Layout */}
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Table of Contents - Sticky Sidebar */}
                <div className="lg:w-72 flex-shrink-0">
                    <div className="lg:sticky lg:top-24 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                        <div className="p-4 bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white">
                            <h2 className="font-semibold flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
                                </svg>
                                On this page
                            </h2>
                        </div>
                        <nav className="p-4 space-y-1">
                            {sections.map((section) => (
                                <a
                                    key={section.id}
                                    href={`#${section.id}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                                        setActiveSection(section.id);
                                    }}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all duration-200
                                        ${activeSection === section.id 
                                            ? 'bg-[#E8F0E9] text-[#2B5F3A] font-medium' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-[#2B5F3A]'
                                        }`}
                                >
                                    <span>{section.icon}</span>
                                    <span>{section.title}</span>
                                </a>
                            ))}
                        </nav>

                        {/* Summary Card */}
                        <div className="p-4 border-t border-gray-100 bg-gray-50">
                            <p className="text-xs text-gray-500">
                                <span className="font-medium text-[#2B5F3A]">TL;DR:</span> We respect your privacy. 
                                Your data is used only for order processing and support, never sold to third parties.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Content Sections */}
                <div className="flex-1">
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                        <div className="p-6 lg:p-8 space-y-8">
                            {sections.map((section, index) => (
                                <section 
                                    key={section.id} 
                                    id={section.id}
                                    className={`scroll-mt-24 ${index !== sections.length - 1 ? 'border-b border-gray-100 pb-8' : ''}`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-10 h-10 bg-[#E8F0E9] rounded-xl flex items-center justify-center text-xl">
                                            {section.icon}
                                        </div>
                                        <div className="flex-1">
                                            <h2 className="text-xl font-semibold text-gray-800 mb-3">
                                                {section.title}
                                            </h2>
                                            <p className="text-gray-600 leading-relaxed">
                                                {section.content}
                                            </p>

                                            {/* Additional details for specific sections */}
                                            {section.id === 'collection' && (
                                                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <div className="bg-gray-50 rounded-xl p-3">
                                                        <p className="text-xs text-gray-500 mb-1">Information you provide:</p>
                                                        <ul className="text-sm text-gray-700 space-y-1">
                                                            <li className="flex items-center gap-2">
                                                                <span className="w-1 h-1 bg-[#2B5F3A] rounded-full"></span>
                                                                Name & Contact details
                                                            </li>
                                                            <li className="flex items-center gap-2">
                                                                <span className="w-1 h-1 bg-[#2B5F3A] rounded-full"></span>
                                                                Shipping address
                                                            </li>
                                                            <li className="flex items-center gap-2">
                                                                <span className="w-1 h-1 bg-[#2B5F3A] rounded-full"></span>
                                                                Order details
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div className="bg-gray-50 rounded-xl p-3">
                                                        <p className="text-xs text-gray-500 mb-1">Automatically collected:</p>
                                                        <ul className="text-sm text-gray-700 space-y-1">
                                                            <li className="flex items-center gap-2">
                                                                <span className="w-1 h-1 bg-[#2B5F3A] rounded-full"></span>
                                                                IP address
                                                            </li>
                                                            <li className="flex items-center gap-2">
                                                                <span className="w-1 h-1 bg-[#2B5F3A] rounded-full"></span>
                                                                Browser type
                                                            </li>
                                                            <li className="flex items-center gap-2">
                                                                <span className="w-1 h-1 bg-[#2B5F3A] rounded-full"></span>
                                                                Device information
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            )}

                                            {section.id === 'rights' && (
                                                <div className="mt-4 flex gap-3">
                                                    <button className="text-sm text-[#2B5F3A] hover:text-[#1E4A2A] underline transition-colors">
                                                        Request Data Access
                                                    </button>
                                                    <button className="text-sm text-[#2B5F3A] hover:text-[#1E4A2A] underline transition-colors">
                                                        Request Data Deletion
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </section>
                            ))}
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className="mt-8 bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] rounded-2xl p-6 lg:p-8 text-white">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold mb-1">Privacy Questions?</h3>
                                    <p className="text-white/80 text-sm">
                                        Contact Thierry directly for any privacy concerns or requests
                                    </p>
                                </div>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row gap-3">
                                <a 
                                    href="mailto:info@tkea237.example" 
                                    className="px-4 py-2 bg-white text-[#2B5F3A] rounded-xl hover:bg-gray-100 transition-all duration-300 font-medium text-sm flex items-center gap-2"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    Email Us
                                </a>
                                <a 
                                    href="https://wa.me/821068879685" 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="px-4 py-2 bg-[#25D366] text-white rounded-xl hover:bg-[#128C7E] transition-all duration-300 font-medium text-sm flex items-center gap-2"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                    </svg>
                                    WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Footer Note */}
                    <div className="mt-6 text-center text-xs text-gray-400">
                        <p>© {new Date().getFullYear()} Tkea237. All rights reserved.</p>
                        <p className="mt-1">
                            <NavLink to="/terms" className="hover:text-[#2B5F3A] transition-colors mx-2">Terms of Service</NavLink>
                            <span>•</span>
                            <NavLink to="/q-and-a" className="hover:text-[#2B5F3A] transition-colors mx-2">Q&A</NavLink>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Privacy;