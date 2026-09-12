import { useEffect, useState, useMemo } from "react";
import AllProduct from "./AllProduct";
import { getProducts } from "../../lib/catalogApi";

const AllProducts = () => {
    const [products, setProducts] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState("All");
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const pageSize = 6;

    useEffect(() => {
        setIsLoading(true);
        getProducts()
            .then((data) => {
                setProducts(data);
                setFiltered(data);
                const uniqueCategories = [...new Set(data.map((p) => p.category))];
                setCategories(uniqueCategories);
                setActiveCategory("All");
                setIsLoading(false);
            })
            .catch(() => setIsLoading(false));
    }, []);

    const handleFilter = (category) => {
        setActiveCategory(category);
        setPage(1);
        if (category === "All") {
            setFiltered(products);
        } else {
            setFiltered(products.filter((p) => p.category === category));
        }
    };

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const start = (page - 1) * pageSize;

    // memoize current page items to avoid slicing on every render
    const pageItems = useMemo(() => filtered.slice(start, start + pageSize), [filtered, start, pageSize]);

    return (
        <div className="flex flex-col lg:flex-row gap-8 px-4 sm:px-6 lg:px-8 mt-6 max-w-7xl mx-auto">
            {/* Sidebar - refined with TKEA green */}
            <div className="w-full lg:w-72 lg:pr-4">
                <div className="lg:sticky lg:top-24 space-y-4">
                    {/* Desktop Filter Panel */}
                    <div className="hidden lg:block bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                        <div className="flex items-center gap-2 mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                            </svg>
                            <h2 className="text-lg font-semibold text-gray-800">Filter by Category</h2>
                        </div>
                        
                        <div className="space-y-2">
                            <button
                                className={`w-full text-left px-4 py-2.5 rounded-xl transition-all duration-200 ${
                                    activeCategory === 'All' 
                                    ? 'bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white shadow-md' 
                                    : 'text-gray-600 hover:bg-[#E8F0E9] hover:text-[#2B5F3A]'
                                }`}
                                onClick={() => handleFilter("All")}
                            >
                                <span className="flex items-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                    </svg>
                                    All Products
                                    {activeCategory === 'All' && (
                                        <span className="ml-auto text-xs bg-white/20 px-2 py-0.5 rounded-full">
                                            {filtered.length}
                                        </span>
                                    )}
                                </span>
                            </button>
                            
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    className={`w-full text-left px-4 py-2.5 rounded-xl transition-all duration-200 capitalize ${
                                        activeCategory === category 
                                        ? 'bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white shadow-md' 
                                        : 'text-gray-600 hover:bg-[#E8F0E9] hover:text-[#2B5F3A]'
                                    }`}
                                    onClick={() => handleFilter(category)}
                                >
                                    <span className="flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                        </svg>
                                        {category}
                                        {activeCategory === category && (
                                            <span className="ml-auto text-xs bg-white/20 px-2 py-0.5 rounded-full">
                                                {filtered.filter(p => p.category === category).length}
                                            </span>
                                        )}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Mobile Filter Dropdown - refined */}
                    <div className="block lg:hidden">
                        <label className="text-sm font-medium text-gray-700 mb-1 block" htmlFor="category-select">
                            Filter by Category
                        </label>
                        <div className="relative">
                            <select
                                id="category-select"
                                className="select w-full bg-white border-2 border-gray-200 rounded-xl py-3 px-4 appearance-none focus:border-[#2B5F3A] focus:ring-2 focus:ring-[#2B5F3A]/20 transition-all duration-200"
                                value={activeCategory}
                                onChange={(e) => handleFilter(e.target.value)}
                            >
                                <option value="All">All Products ({products.length})</option>
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category} ({products.filter(p => p.category === category).length})
                                    </option>
                                ))}
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-[#2B5F3A]">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Active Filters Summary */}
                    {activeCategory !== "All" && (
                        <div className="bg-[#E8F0E9] rounded-xl p-4 border border-[#2B5F3A]/20">
                            <p className="text-sm text-[#2B5F3A]">
                                <span className="font-semibold">{filtered.length}</span> products in{" "}
                                <span className="font-semibold capitalize">{activeCategory}</span>
                            </p>
                            <button 
                                onClick={() => handleFilter("All")}
                                className="text-xs text-[#2B5F3A] underline mt-2 hover:text-[#1E4A2A] transition-colors"
                            >
                                Clear filter
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Product Grid Section */}
            <div className="w-full lg:flex-1">
                {/* Results Summary */}
                <div className="flex justify-between items-center mb-6">
                    <p className="text-gray-600">
                        Showing <span className="font-semibold text-[#2B5F3A]">{start + 1}-{Math.min(start + pageSize, filtered.length)}</span> of{" "}
                        <span className="font-semibold text-[#2B5F3A]">{filtered.length}</span> products
                    </p>
                    <div className="text-sm text-gray-500">
                        Page {page} of {totalPages}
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
                        {/* Product Grid */}
                        {pageItems.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {pageItems.map((product) => (
                                    <AllProduct key={product.product_id} product={product} />
                                ))}
                            </div>
                        ) : (
                            // Empty State
                            <div className="text-center py-16 bg-gray-50 rounded-2xl">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                </svg>
                                <h3 className="text-lg font-semibold text-gray-700 mb-2">No products found</h3>
                                <p className="text-gray-500 mb-4">Try selecting a different category</p>
                                <button 
                                    onClick={() => handleFilter("All")}
                                    className="btn bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white border-0 hover:from-[#1E4A2A] hover:to-[#3D7A4A]"
                                >
                                    View All Products
                                </button>
                            </div>
                        )}

                        {/* Pagination - refined with TKEA green */}
                        {totalPages > 1 && pageItems.length > 0 && (
                            <div className="flex items-center justify-center gap-2 mt-10">
                                <button
                                    className="btn btn-sm bg-white border-2 border-gray-200 hover:border-[#2B5F3A] hover:text-[#2B5F3A] rounded-xl px-4 disabled:opacity-50 disabled:hover:border-gray-200 disabled:hover:text-gray-400 transition-all duration-200"
                                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                                    disabled={page === 1}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>

                                <div className="flex gap-1">
                                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                        let pageNum;
                                        if (totalPages <= 5) {
                                            pageNum = i + 1;
                                        } else if (page <= 3) {
                                            pageNum = i + 1;
                                        } else if (page >= totalPages - 2) {
                                            pageNum = totalPages - 4 + i;
                                        } else {
                                            pageNum = page - 2 + i;
                                        }
                                        
                                        return (
                                            <button
                                                key={pageNum}
                                                className={`btn btn-sm w-10 rounded-xl transition-all duration-200 ${
                                                    page === pageNum 
                                                    ? 'bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white border-0 shadow-md' 
                                                    : 'bg-white border-2 border-gray-200 hover:border-[#2B5F3A] hover:text-[#2B5F3A]'
                                                }`}
                                                onClick={() => setPage(pageNum)}
                                            >
                                                {pageNum}
                                            </button>
                                        );
                                    })}
                                </div>

                                <button
                                    className="btn btn-sm bg-white border-2 border-gray-200 hover:border-[#2B5F3A] hover:text-[#2B5F3A] rounded-xl px-4 disabled:opacity-50 disabled:hover:border-gray-200 disabled:hover:text-gray-400 transition-all duration-200"
                                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                    disabled={page >= totalPages}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default AllProducts;