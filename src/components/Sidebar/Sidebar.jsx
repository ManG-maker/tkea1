import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const Sidebar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [priceRange, setPriceRange] = useState([0, 5000]);
    const [selectedBrands, setSelectedBrands] = useState([]);

    // Close sidebar on mobile after navigation
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    const categories = [
        { name: 'All Products', path: '/', icon: '📦', count: 156 },
        { name: 'Laptops', path: '/category/laptops', icon: '💻', count: 24 },
        { name: 'Mobiles & Tablets', path: '/category/mobiles-tablets', icon: '📱', count: 42 },
        { name: 'Televisions', path: '/category/televisions', icon: '📺', count: 18 },
        { name: 'Smart Watches', path: '/category/smart-watches', icon: '⌚', count: 12 },
        { name: 'Accessories', path: '/category/accessories', icon: '🎧', count: 35 },
        { name: 'Home Appliances', path: '/category/home-appliances', icon: '🏠', count: 15 },
        { name: 'Kitchen Appliances', path: '/category/kitchen-appliances', icon: '🍳', count: 10 }
    ];

    const brands = [
        'Samsung', 'Apple', 'LG', 'Sony', 'Dell', 'HP', 'Lenovo', 'Xiaomi'
    ];

    const handleBrandToggle = (brand) => {
        setSelectedBrands(prev =>
            prev.includes(brand)
                ? prev.filter(b => b !== brand)
                : [...prev, brand]
        );
    };

    const clearFilters = () => {
        setPriceRange([0, 5000]);
        setSelectedBrands([]);
    };

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed bottom-4 left-4 z-50 bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                aria-label="Toggle filters"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
            </button>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed lg:sticky top-0 lg:top-24 left-0 h-full lg:h-auto z-50
                w-72 bg-white shadow-2xl lg:shadow-lg 
                transform transition-transform duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                overflow-y-auto
            `}>
                <div className="p-5">
                    {/* Header with close button */}
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                            </svg>
                            Filters
                        </h2>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="lg:hidden p-1 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Categories */}
                    <div className="mb-6">
                        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                            <span className="w-1 h-4 bg-[#2B5F3A] rounded-full"></span>
                            Categories
                        </h3>
                        <ul className="space-y-1">
                            {categories.map((category) => (
                                <li key={category.path}>
                                    <NavLink
                                        to={category.path}
                                        className={({ isActive }) =>
                                            `flex items-center justify-between px-3 py-2 rounded-xl transition-all duration-200
                                            ${isActive
                                                ? 'bg-gradient-to-r from-[#E8F0E9] to-[#C0DEC5] text-[#2B5F3A] font-medium'
                                                : 'text-gray-600 hover:bg-[#E8F0E9] hover:text-[#2B5F3A]'
                                            }`
                                        }
                                    >
                                        <span className="flex items-center gap-2">
                                            <span>{category.icon}</span>
                                            <span>{category.name}</span>
                                        </span>
                                        <span className="text-xs bg-white/50 px-2 py-0.5 rounded-full">
                                            {category.count}
                                        </span>
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Price Range Filter */}
                    <div className="mb-6">
                        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                            <span className="w-1 h-4 bg-[#2B5F3A] rounded-full"></span>
                            Price Range
                        </h3>
                        <div className="px-2">
                            <input
                                type="range"
                                min="0"
                                max="5000"
                                value={priceRange[1]}
                                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#2B5F3A]"
                            />
                            <div className="flex justify-between mt-2 text-sm text-gray-600">
                                <span>${priceRange[0]}</span>
                                <span>${priceRange[1]}</span>
                            </div>
                        </div>
                    </div>

                    {/* Brands Filter */}
                    <div className="mb-6">
                        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                            <span className="w-1 h-4 bg-[#2B5F3A] rounded-full"></span>
                            Brands
                        </h3>
                        <div className="space-y-2">
                            {brands.map((brand) => (
                                <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={selectedBrands.includes(brand)}
                                        onChange={() => handleBrandToggle(brand)}
                                        className="w-4 h-4 rounded border-gray-300 text-[#2B5F3A] focus:ring-[#2B5F3A] focus:ring-2"
                                    />
                                    <span className="text-sm text-gray-600 group-hover:text-[#2B5F3A] transition-colors">
                                        {brand}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Rating Filter */}
                    <div className="mb-6">
                        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                            <span className="w-1 h-4 bg-[#2B5F3A] rounded-full"></span>
                            Customer Rating
                        </h3>
                        <div className="space-y-2">
                            {[4, 3, 2, 1].map((stars) => (
                                <label key={stars} className="flex items-center gap-2 cursor-pointer group">
                                    <input type="radio" name="rating" className="text-[#2B5F3A] focus:ring-[#2B5F3A]" />
                                    <span className="flex items-center gap-1 text-sm text-gray-600 group-hover:text-[#2B5F3A]">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <svg key={i} xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${i < stars ? 'text-yellow-400' : 'text-gray-300'}`} viewBox="0 0 20 20" fill="currentColor">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                        <span>& Up</span>
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Clear Filters Button */}
                    <button
                        onClick={clearFilters}
                        className="w-full mt-4 px-4 py-2 border-2 border-[#2B5F3A] text-[#2B5F3A] rounded-xl hover:bg-[#E8F0E9] transition-all duration-200 text-sm font-medium"
                    >
                        Clear All Filters
                    </button>

                    {/* Apply Filters Button (Mobile) */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="lg:hidden w-full mt-2 px-4 py-2 bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white rounded-xl hover:from-[#1E4A2A] hover:to-[#3D7A4A] transition-all duration-200 text-sm font-medium"
                    >
                        Apply Filters
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;