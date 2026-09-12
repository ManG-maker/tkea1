import { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import AllProduct from "./AllProduct";
import { getProducts } from "../../lib/catalogApi";

const slugToCategory = (slug) => {
    const map = {
        "mobiles-tablets": "Mobiles & Tablets",
        "televisions": "Televisions",
        "laptops": "Laptops",
        "washing-machines": "Washing Machines",
        "home-appliances": "Home Appliances",
        "kitchen-appliances": "Kitchen Appliances",
        "camera": "Camera",
        "accessories": "Accessories",
    };
    return map[slug] || decodeURIComponent(slug);
};

// Category icons mapping
const categoryIcons = {
    "Mobiles & Tablets": (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    ),
    "Televisions": (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
    "Laptops": (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
    "Washing Machines": (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
    ),
    "Home Appliances": (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l2-2m-2 2l2 2m-2-2v6m12-6l2-2m0 0l2-2m-2 2l2 2m-2-2v6M9 6h6M9 12h6M9 18h6" />
    ),
    "Kitchen Appliances": (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    ),
    "Camera": (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    ),
    "Accessories": (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    )
};

const CategoryPage = () => {
    const { slug } = useParams();
    const category = slugToCategory(slug);
    const [items, setItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [sortBy, setSortBy] = useState('default');

    useEffect(() => {
        setIsLoading(true);
        getProducts()
            .then(data => {
                const filtered = data.filter(p => 
                    String(p.category).toLowerCase() === String(category).toLowerCase()
                );
                setItems(filtered);
                setIsLoading(false);
            })
            .catch(() => setIsLoading(false));
    }, [category]);

    const handleSort = (type) => {
        setSortBy(type);
        let sortedItems = [...items];
        if (type === 'price-low') {
            sortedItems.sort((a, b) => a.price - b.price);
        } else if (type === 'price-high') {
            sortedItems.sort((a, b) => b.price - a.price);
        } else if (type === 'name') {
            sortedItems.sort((a, b) => a.product_title.localeCompare(b.product_title));
        }
        setItems(sortedItems);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                <NavLink to="/" className="hover:text-[#2B5F3A] transition-colors">
                    Home
                </NavLink>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
                <NavLink to="/products" className="hover:text-[#2B5F3A] transition-colors">
                    Products
                </NavLink>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-[#2B5F3A] font-medium capitalize">{category}</span>
            </nav>

            {/* Category Header */}
            <div className="bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] rounded-2xl p-8 mb-8 text-white">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {categoryIcons[category] || (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            )}
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-bold mb-2">{category}</h1>
                        <p className="text-white/80">
                            {items.length} {items.length === 1 ? 'product' : 'products'} available
                        </p>
                    </div>
                </div>
            </div>

            {/* Loading State */}
            {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="relative">
                        <div className="w-12 h-12 border-4 border-[#2B5F3A]/20 border-t-[#2B5F3A] rounded-full animate-spin"></div>
                        <p className="mt-4 text-gray-500">Loading products...</p>
                    </div>
                </div>
            ) : (
                <>
                    {/* Sort and Filter Bar */}
                    {items.length > 0 && (
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                            <p className="text-gray-600">
                                Showing <span className="font-semibold text-[#2B5F3A]">{items.length}</span> products
                            </p>
                            
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-500">Sort by:</span>
                                <select 
                                    className="select select-sm bg-white border-2 border-gray-200 rounded-xl focus:border-[#2B5F3A] focus:ring-2 focus:ring-[#2B5F3A]/20 transition-all duration-200"
                                    value={sortBy}
                                    onChange={(e) => handleSort(e.target.value)}
                                >
                                    <option value="default">Default</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Products Grid */}
                    {items.length === 0 ? (
                        <div className="text-center py-16 bg-gray-50 rounded-2xl">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                            </svg>
                            <h3 className="text-lg font-semibold text-gray-700 mb-2">No products found</h3>
                            <p className="text-gray-500 mb-4">We couldn't find any products in this category.</p>
                            <NavLink 
                                to="/products" 
                                className="inline-block btn bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white border-0 hover:from-[#1E4A2A] hover:to-[#3D7A4A]"
                            >
                                Browse All Products
                            </NavLink>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {items.map(p => (
                                    <AllProduct key={p.product_id} product={p} />
                                ))}
                            </div>

                            {/* Related Categories */}
                            <div className="mt-12 pt-8 border-t border-gray-200">
                                <h2 className="text-lg font-semibold text-gray-800 mb-4">Related Categories</h2>
                                <div className="flex flex-wrap gap-3">
                                    {['Mobiles & Tablets', 'Laptops', 'Accessories', 'Camera'].map((cat) => (
                                        cat !== category && (
                                            <NavLink
                                                key={cat}
                                                to={`/category/${cat.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                                                className="px-4 py-2 bg-gray-100 hover:bg-[#E8F0E9] text-gray-600 hover:text-[#2B5F3A] rounded-xl transition-all duration-200"
                                            >
                                                {cat}
                                            </NavLink>
                                        )
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </>
            )}
        </div>
    );
};

export default CategoryPage;