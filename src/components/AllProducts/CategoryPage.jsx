import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AllProduct from "./AllProduct";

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

const CategoryPage = () => {
    const { slug } = useParams();
    const category = slugToCategory(slug);
    const [items, setItems] = useState([]);

    useEffect(() => {
        fetch('/gadgets.json')
            .then(res => res.json())
            .then(data => {
                const filtered = data.filter(p => String(p.category).toLowerCase() === String(category).toLowerCase());
                setItems(filtered);
            });
    }, [category]);

    return (
        <div className="max-w-6xl mx-auto px-4 py-6">
            <h1 className="text-2xl sm:text-3xl font-bold mb-4">{category}</h1>
            {items.length === 0 ? (
                <p className="text-gray-600">No products found for this category yet.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {items.map(p => (
                        <AllProduct key={p.product_id} product={p} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategoryPage;
