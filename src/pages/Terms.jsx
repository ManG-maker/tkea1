import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Terms = () => {
    const [activeSection, setActiveSection] = useState(null);
    const [accepted, setAccepted] = useState(false);
    const lastUpdated = "March 1, 2026";

    const sections = [
        {
            id: 'ordering',
            title: 'Ordering',
            icon: '🛒',
            content: 'By placing an order through Tkea237, you agree to these terms and conditions. Orders are subject to product availability, payment confirmation, and acceptance by Tkea237. We reserve the right to cancel or refuse any order at our discretion.',
            details: [
                'All orders require payment confirmation before processing',
                'We may contact you to verify order details',
                'Order confirmation email serves as contract acceptance'
            ]
        },
        {
            id: 'pricing',
            title: 'Pricing & Payment',
            icon: '💰',
            content: 'Prices shown are in USD and exclude shipping, customs duties, and local taxes unless explicitly stated otherwise. We accept various payment methods as listed on our site.',
            details: [
                'Bank transfers (international)',
                'Mobile Money (Cameroon)',
                'Cryptocurrency (by arrangement)',
                'Prices subject to change without notice',
                'All payments must be received before shipping'
            ]
        },
        {
            id: 'shipping',
            title: 'Shipping & Delivery',
            icon: '🚚',
            content: 'Shipping times vary depending on destination, carrier, and customs processing. Customers should expect additional time for customs clearance, especially in Cameroon.',
            details: [
                'Standard shipping: 4-6 weeks',
                'Express shipping: 2-3 weeks (additional cost)',
                'Tracking provided for all shipments',
                'Not responsible for customs delays',
                'Risk of loss passes to buyer upon delivery to carrier'
            ]
        },
        {
            id: 'customs',
            title: 'Customs, Duties & Taxes',
            icon: '🏛️',
            content: 'Import duties, taxes, and customs clearance fees are the sole responsibility of the customer. Tkea237 provides necessary documentation but cannot guarantee or prepay these charges.',
            details: [
                'Duties vary by country and product value',
                'We provide commercial invoice for customs',
                'Contact local customs for exact rates',
                'Failure to pay duties may result in return/abandonment'
            ]
        },
        {
            id: 'returns',
            title: 'Returns & Warranty',
            icon: '🛡️',
            content: 'Products come with manufacturer warranties where applicable. For defects or returns, contact Thierry via WhatsApp within 7 days of delivery for instructions.',
            details: [
                'Defective items: Return shipping covered',
                'Change of mind: Buyer pays return shipping',
                'Items must be in original condition',
                'Warranty period: Typically 6-12 months',
                'Keep proof of purchase for all claims'
            ]
        },
        {
            id: 'liability',
            title: 'Limitation of Liability',
            icon: '⚖️',
            content: 'Tkea237 is not liable for indirect, incidental, or consequential losses arising from the use or inability to use our products or services.',
            details: [
                'Maximum liability limited to product purchase price',
                'Not responsible for data loss or business interruption',
                'Not liable for third-party actions (customs, carriers)',
                'Some jurisdictions may not allow these limitations'
            ]
        },
        {
            id: 'privacy',
            title: 'Privacy & Data Use',
            icon: '🔒',
            content: 'Your privacy is important to us. Please review our Privacy Policy for information on how we collect, use, and protect your personal data.',
            details: [
                'Data used for order processing and support',
                'We do not sell personal information',
                'Secure data storage practices',
                'You may request data deletion'
            ]
        },
        {
            id: 'changes',
            title: 'Changes to Terms',
            icon: '📝',
            content: 'We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Continued use of our services constitutes acceptance.',
            details: [
                'Check this page periodically for updates',
                'Material changes will be notified via email',
                'Last updated: ' + lastUpdated
            ]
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
                <span className="text-[#2B5F3A] font-medium">Terms & Conditions</span>
            </nav>

            {/* Header */}
            <div className="text-center mb-10">
                <div className="inline-block p-3 bg-[#E8F0E9] rounded-2xl mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                    Terms &{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A]">
                        Conditions
                    </span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Please read these terms carefully before using our services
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
                                <span className="font-medium text-[#2B5F3A]">Quick summary:</span> By using Tkea237, 
                                you agree to our ordering, payment, and shipping terms. Contact us with any questions.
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
                                            <p className="text-gray-600 leading-relaxed mb-4">
                                                {section.content}
                                            </p>

                                            {/* Additional details */}
                                            <div className="bg-gray-50 rounded-xl p-4">
                                                <h3 className="text-sm font-semibold text-gray-700 mb-2">Key points:</h3>
                                                <ul className="space-y-2">
                                                    {section.details.map((detail, idx) => (
                                                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#2B5F3A] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            </svg>
                                                            {detail}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            ))}
                        </div>
                    </div>

                    {/* Acceptance Checkbox */}
                    <div className="mt-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                        <label className="flex items-start gap-3 cursor-pointer">
                            <input 
                                type="checkbox" 
                                checked={accepted}
                                onChange={(e) => setAccepted(e.target.checked)}
                                className="mt-1 w-4 h-4 rounded border-gray-300 text-[#2B5F3A] focus:ring-[#2B5F3A] focus:ring-2"
                            />
                            <span className="text-sm text-gray-600">
                                I have read and agree to the Terms & Conditions, including the shipping, payment, 
                                and liability provisions. I understand that import duties and taxes are my responsibility.
                            </span>
                        </label>
                        
                        {accepted && (
                            <div className="mt-4 p-3 bg-[#E8F0E9] rounded-xl text-sm text-[#2B5F3A] flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                Thank you for accepting our terms. You may now proceed with your order.
                            </div>
                        )}
                    </div>

                    {/* Contact Section */}
                    <div className="mt-8 bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] rounded-2xl p-6 lg:p-8 text-white">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold mb-1">Questions about our terms?</h3>
                                    <p className="text-white/80 text-sm">
                                        Contact Thierry directly for clarification
                                    </p>
                                </div>
                            </div>
                            
                            <a 
                                href="https://wa.me/821068879685" 
                                target="_blank" 
                                rel="noreferrer"
                                className="px-6 py-3 bg-[#25D366] text-white rounded-xl hover:bg-[#128C7E] transition-all duration-300 font-medium text-sm flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                                Ask on WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* Related Links */}
                    <div className="mt-6 text-center text-xs text-gray-400">
                        <p>© {new Date().getFullYear()} Tkea237. All rights reserved.</p>
                        <p className="mt-1">
                            <NavLink to="/privacy" className="hover:text-[#2B5F3A] transition-colors mx-2">Privacy Policy</NavLink>
                            <span>•</span>
                            <NavLink to="/q-and-a" className="hover:text-[#2B5F3A] transition-colors mx-2">Q&A</NavLink>
                            <span>•</span>
                            <NavLink to="/contact" className="hover:text-[#2B5F3A] transition-colors mx-2">Contact</NavLink>
                        </p>
                    </div>
                </div>
            </div>

            {/* Print/Download Option */}
            <div className="mt-8 flex justify-end gap-3">
                <button 
                    onClick={() => window.print()}
                    className="px-4 py-2 bg-white border-2 border-gray-200 text-gray-600 rounded-xl hover:border-[#2B5F3A] hover:text-[#2B5F3A] transition-all duration-200 text-sm flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Print Terms
                </button>
                <button 
                    className="px-4 py-2 bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white rounded-xl hover:from-[#1E4A2A] hover:to-[#3D7A4A] transition-all duration-200 text-sm flex items-center gap-2 shadow-md"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download PDF
                </button>
            </div>
        </div>
    );
};

export default Terms;