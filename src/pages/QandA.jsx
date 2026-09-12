import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const QandA = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');
    const [expandedId, setExpandedId] = useState(null);

    const categories = [
        { id: 'all', name: 'All Questions', icon: '📋' },
        { id: 'shipping', name: 'Shipping', icon: '🚚' },
        { id: 'payment', name: 'Payment', icon: '💰' },
        { id: 'warranty', name: 'Warranty & Returns', icon: '🛡️' },
        { id: 'support', name: 'Support', icon: '💬' }
    ];

    const qaData = [
        {
            id: 1,
            category: 'shipping',
            question: 'How long does shipping to Cameroon take?',
            answer: 'Shipping times vary by carrier and customs processing. Typical door-to-door delivery ranges from 2 to 6 weeks. For faster options, contact Thierry for an express quote.',
            details: [
                'Standard shipping: 4-6 weeks',
                'Express shipping: 2-3 weeks (additional cost)',
                'Tracking provided for all shipments'
            ],
            helpful: 24
        },
        {
            id: 2,
            category: 'payment',
            question: 'Who pays import duties and taxes?',
            answer: 'Import duties and local taxes are the responsibility of the buyer. We provide documentation to help customs clearance but cannot pay local duties on your behalf.',
            details: [
                'Duties vary by product type and value',
                'We provide commercial invoice for customs',
                'Contact local customs for exact rates'
            ],
            helpful: 18
        },
        {
            id: 3,
            category: 'payment',
            question: 'What payment methods are accepted?',
            answer: 'We accept bank transfers and other methods by arrangement. For customers in Cameroon we can discuss mobile money or local payment partners — message Thierry on WhatsApp to arrange.',
            details: [
                'International bank transfer (preferred)',
                'Mobile Money (Cameroon)',
                'Cryptocurrency (by arrangement)'
            ],
            helpful: 32
        },
        {
            id: 4,
            category: 'warranty',
            question: 'Do products have warranty?',
            answer: 'Most devices include manufacturer warranty. Warranty coverage depends on the brand and model; contact Thierry for warranty details before purchase.',
            details: [
                'Typically 6-12 months manufacturer warranty',
                'Extended warranty available on request',
                'Keep proof of purchase for warranty claims'
            ],
            helpful: 15
        },
        {
            id: 5,
            category: 'warranty',
            question: 'How do I request a return?',
            answer: 'If a product is defective, message Thierry on WhatsApp with photos and order information. We\'ll review and provide return instructions. Return shipping may be required depending on the case.',
            details: [
                'Report issues within 7 days of delivery',
                'Provide photos/videos of defect',
                'Return shipping costs covered for defective items'
            ],
            helpful: 21
        },
        {
            id: 6,
            category: 'support',
            question: 'How can I contact support?',
            answer: 'Fastest way is WhatsApp: +82 10 6887 9685. You can also use the Contact page for other inquiries.',
            details: [
                'WhatsApp: Response within 2-4 hours',
                'Email: Response within 24 hours',
                'Business hours: Mon-Sat 09:00-18:00 KST'
            ],
            helpful: 45
        },
        {
            id: 7,
            category: 'shipping',
            question: 'Do you ship to other African countries?',
            answer: 'Yes! While we focus on Cameroon, we ship to most African countries. Contact us with your location for a shipping quote.',
            details: [
                'Shipping available to: Cameroon, Nigeria, Kenya, Ghana, Senegal',
                'Rates vary by country and weight',
                'Contact for specific country availability'
            ],
            helpful: 12
        },
        {
            id: 8,
            category: 'payment',
            question: 'Is there a minimum order value?',
            answer: 'No minimum order value, but shipping costs may be higher for small orders. We recommend combining items to save on shipping.',
            details: [
                'No minimum order requirement',
                'Combine items for better shipping value',
                'Bulk orders eligible for discounts'
            ],
            helpful: 8
        }
    ];

    const filteredQA = qaData.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             item.answer.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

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
                <span className="text-[#2B5F3A] font-medium">Q&A</span>
            </nav>

            {/* Header */}
            <div className="text-center mb-10">
                <div className="inline-block p-3 bg-[#E8F0E9] rounded-2xl mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
                    Frequently Asked{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A]">
                        Questions
                    </span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Find answers to common questions about shipping, payments, warranties, and more
                </p>
            </div>

            {/* Search and Filter Bar */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
                <div className="flex flex-col lg:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            placeholder="Search questions..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#2B5F3A] focus:ring-2 focus:ring-[#2B5F3A]/20 transition-all duration-200"
                        />
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>

                    {/* Category Filter - Desktop */}
                    <div className="hidden lg:flex items-center gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                                    ${activeCategory === cat.id 
                                        ? 'bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white shadow-md' 
                                        : 'bg-gray-100 text-gray-600 hover:bg-[#E8F0E9] hover:text-[#2B5F3A]'
                                    }`}
                            >
                                <span className="mr-2">{cat.icon}</span>
                                {cat.name}
                            </button>
                        ))}
                    </div>

                    {/* Category Filter - Mobile */}
                    <div className="lg:hidden">
                        <select 
                            value={activeCategory}
                            onChange={(e) => setActiveCategory(e.target.value)}
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#2B5F3A] focus:ring-2 focus:ring-[#2B5F3A]/20"
                        >
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.icon} {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Results Count */}
            <div className="flex justify-between items-center mb-6">
                <p className="text-gray-600">
                    Showing <span className="font-semibold text-[#2B5F3A]">{filteredQA.length}</span> answers
                </p>
                {searchTerm && (
                    <button 
                        onClick={() => setSearchTerm('')}
                        className="text-sm text-[#2B5F3A] hover:text-[#1E4A2A] underline transition-colors"
                    >
                        Clear search
                    </button>
                )}
            </div>

            {/* Q&A Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredQA.map((item) => (
                    <div 
                        key={item.id}
                        className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300"
                    >
                        {/* Question Header */}
                        <div 
                            className="p-6 cursor-pointer"
                            onClick={() => toggleExpand(item.id)}
                        >
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0 w-10 h-10 bg-[#E8F0E9] rounded-xl flex items-center justify-center text-lg">
                                    {categories.find(c => c.id === item.category)?.icon}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between gap-4">
                                        <h3 className="text-lg font-semibold text-gray-800 hover:text-[#2B5F3A] transition-colors">
                                            {item.question}
                                        </h3>
                                        <svg 
                                            xmlns="http://www.w3.org/2000/svg" 
                                            className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${expandedId === item.id ? 'rotate-180' : ''}`}
                                            fill="none" 
                                            viewBox="0 0 24 24" 
                                            stroke="currentColor"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                    
                                    {/* Preview Answer */}
                                    {expandedId !== item.id && (
                                        <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                                            {item.answer}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Expanded Answer */}
                        {expandedId === item.id && (
                            <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-gray-50">
                                <div className="ml-14">
                                    <p className="text-gray-700 mb-4">{item.answer}</p>
                                    
                                    {/* Additional Details */}
                                    {item.details && (
                                        <div className="mb-4">
                                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Additional details:</h4>
                                            <ul className="space-y-2">
                                                {item.details.map((detail, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#2B5F3A] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                        </svg>
                                                        {detail}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Helpful Section */}
                                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                                        <button 
                                            className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#2B5F3A] transition-colors"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                // Add helpful count logic here
                                            }}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                                            </svg>
                                            <span>Was this helpful? ({item.helpful})</span>
                                        </button>
                                        
                                        <a 
                                            href="https://wa.me/821068879685" 
                                            target="_blank" 
                                            rel="noreferrer"
                                            className="text-sm text-[#2B5F3A] hover:text-[#1E4A2A] flex items-center gap-1 transition-colors"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                            </svg>
                                            Ask for details
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* No Results */}
            {filteredQA.length === 0 && (
                <div className="text-center py-16 bg-gray-50 rounded-2xl">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">No questions found</h3>
                    <p className="text-gray-500 mb-4">Try adjusting your search or filter</p>
                    <button 
                        onClick={() => {
                            setSearchTerm('');
                            setActiveCategory('all');
                        }}
                        className="btn bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white border-0 hover:from-[#1E4A2A] hover:to-[#3D7A4A]"
                    >
                        Clear all filters
                    </button>
                </div>
            )}

            {/* Still Have Questions */}
            <div className="mt-12 bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] rounded-2xl p-8 text-white">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-1">Still have questions?</h3>
                            <p className="text-white/80 text-sm">
                                Can't find the answer you're looking for? Contact Thierry directly
                            </p>
                        </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a 
                            href="https://wa.me/821068879685" 
                            target="_blank" 
                            rel="noreferrer"
                            className="px-6 py-3 bg-[#25D366] text-white rounded-xl hover:bg-[#128C7E] transition-all duration-300 font-medium text-sm flex items-center gap-2"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                            Message on WhatsApp
                        </a>
                        <NavLink 
                            to="/contact"
                            className="px-6 py-3 bg-white text-[#2B5F3A] rounded-xl hover:bg-gray-100 transition-all duration-300 font-medium text-sm flex items-center gap-2"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Contact Page
                        </NavLink>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QandA;