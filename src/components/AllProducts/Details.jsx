import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Details = () => {
    const { product_id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        fetch('/gadgets.json')
            .then(res => res.json())
            .then(data => {
                const found = data.find(item => String(item.product_id) === product_id);
                setProduct(found);
            });
    }, [product_id]);

    if (!product) {
        return <div className="text-center mt-10 text-red-500">Product not found or loading...</div>;
    }

    const {
        product_title,
        product_image,
        category,
        description,
        price,
        Specification,
        rating,
    } = product;

    // convert category name to slug used by CategoryPage routes
    const categoryToSlug = (c) => {
        if (!c) return '';
        const map = {
            'Mobiles & Tablets': 'mobiles-tablets',
            'Televisions': 'televisions',
            'Laptops': 'laptops',
            'Washing Machines': 'washing-machines',
            'Home Appliances': 'home-appliances',
            'Kitchen Appliances': 'kitchen-appliances',
            'Camera': 'camera',
            'Accessories': 'accessories'
        };
        // try exact map, otherwise fallback to a simple slugify
        return map[c] || String(c).toLowerCase().replace(/\s+/g, '-');
    };

    const handleBack = () => {
        const slug = categoryToSlug(category);
        if (slug) navigate(`/category/${slug}`);
        else navigate('/');
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg mt-6">
            <button onClick={handleBack} className="btn btn-ghost mb-4">← Back</button>
            <h1 className="text-3xl font-bold mb-4">{product_title}</h1>
            <img src={product_image} alt={product_title} className="w-full max-h-96 object-contain mb-4" />
            <p className="mb-2"><strong>Category:</strong> {category}</p>
            <p className="mb-2"><strong>Description:</strong> {description}</p>
            <p className="mb-2"><strong>Specifications:</strong> {Specification}</p>
            <p className="mb-2"><strong>Rating:</strong> {rating} ⭐</p>
            <p className="text-xl mt-4 font-bold">Price: ${price}</p>
            <div>
                <button className="btn btn-ghost mt-2 text-white bg-cyan-600">Buy Now</button>
            </div>
        </div>
    );
};

export default Details;
