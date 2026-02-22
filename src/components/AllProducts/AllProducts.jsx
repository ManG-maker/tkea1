import { useEffect, useState } from "react";
import AllProduct from "./AllProduct";

const AllProducts = () => {
    const [products, setProducts] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState("All");
    const [page, setPage] = useState(1);
    const pageSize = 6; // show 6 cards per page for balanced desktop layout

    useEffect(() => {
        fetch("/gadgets.json")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setFiltered(data);
                const uniqueCategories = [...new Set(data.map((p) => p.category))];
                const required = [
                    "Mobiles & Tablets",
                    "Televisions",
                    "Laptops",
                    "Washing Machines",
                    "Home Appliances",
                    "Kitchen Appliances",
                    "Camera",
                    "Accessories",
                ];
                // Merge required categories first, then any from data (remove duplicates)
                const merged = [...new Set([...required, ...uniqueCategories])];
                setCategories(merged);
                setActiveCategory("All");
            });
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

    return (
        <div className="flex flex-col lg:flex-row gap-6 px-4 mt-6">
            {/* Sidebar for desktop (sticky) - fixed width for better PC layout */}
            <div className="w-full lg:w-72 lg:pr-8">
                <div className="hidden lg:block lg:sticky lg:top-20">
                    <h2 className="text-lg font-semibold mb-4">Filter by Category</h2>
                    <div className="flex flex-col gap-3">
                        <button
                            className={`btn btn-outline btn-sm justify-start ${activeCategory === 'All' ? 'btn-primary' : ''}`}
                            onClick={() => handleFilter("All")}
                        >
                            All
                        </button>
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`btn btn-outline btn-sm capitalize justify-start ${activeCategory === category ? 'btn-primary' : ''}`}
                                onClick={() => handleFilter(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Mobile dropdown */}
                <div className="block lg:hidden mb-4">
                    <label className="sr-only" htmlFor="category-select">Filter products</label>
                    <select
                        id="category-select"
                        className="select select-bordered w-full"
                        value={activeCategory}
                        onChange={(e) => handleFilter(e.target.value)}
                    >
                        <option value="All">All</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Product Grid */}
            <div className="w-full lg:flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                    {(() => {
                        const start = (page - 1) * pageSize;
                        const pageItems = filtered.slice(start, start + pageSize);
                        return pageItems.map((product) => (
                            <AllProduct key={product.product_id} product={product} />
                        ));
                    })()}
                </div>

                {/* Pagination controls */}
                <div className="flex items-center justify-center gap-2 mt-6">
                    <button
                        className="btn btn-sm"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                    >
                        Prev
                    </button>

                    {(() => {
                        const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
                        const pages = [];
                        // show up to 5 page buttons centered around current
                        const range = 2;
                        const start = Math.max(1, page - range);
                        const end = Math.min(totalPages, page + range);
                        for (let i = start; i <= end; i++) {
                            pages.push(
                                <button
                                    key={i}
                                    className={`btn btn-sm ${i === page ? 'btn-primary' : 'btn-ghost'}`}
                                    onClick={() => setPage(i)}
                                >
                                    {i}
                                </button>
                            );
                        }
                        return pages;
                    })()}

                    <button
                        className="btn btn-sm"
                        onClick={() => setPage((p) => p + 1)}
                        disabled={page >= Math.ceil(filtered.length / pageSize)}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AllProducts;
