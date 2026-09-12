import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProduct, getProductImages, imageUrl } from "../../lib/catalogApi";

const Details = () => {
    const { product_id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        setIsLoading(true);
        Promise.all([getProduct(product_id), getProductImages(product_id)])
            .then(([found, images]) => {
                setProduct({ ...found, images });
                setSelectedImage(found?.product_image);
                setIsLoading(false);
            })
            .catch(() => setIsLoading(false));
    }, [product_id]);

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
        return map[c] || String(c).toLowerCase().replace(/\s+/g, '-');
    };

    const handleBack = () => {
        const slug = categoryToSlug(product?.category);
        if (slug) navigate(`/category/${slug}`);
        else navigate('/');
    };

    const handleAddToCart = () => {
        // Add to cart logic here
        console.log('Added to cart:', { ...product, quantity });
    };

    const handleBuyNow = () => {
        // Buy now logic here
        console.log('Buy now:', { ...product, quantity });
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <div className="relative">
                    <div className="w-12 h-12 border-4 border-[#2B5F3A]/20 border-t-[#2B5F3A] rounded-full animate-spin"></div>
                    <p className="mt-4 text-gray-500">Loading product details...</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-16 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Product Not Found</h2>
                <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
                <button 
                    onClick={() => navigate('/products')}
                    className="btn bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white border-0 hover:from-[#1E4A2A] hover:to-[#3D7A4A] px-6 py-3 rounded-xl"
                >
                    Browse Products
                </button>
            </div>
        );
    }

    const {
        product_title,
        product_image,
        category,
        description,
        price,
        Specification,
        rating,
        inStock,
        brand,
        warranty,
        color,
        dimensions,
        weight
    } = product;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                <button onClick={() => navigate('/')} className="hover:text-[#2B5F3A] transition-colors">
                    Home
                </button>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
                <button onClick={() => navigate('/products')} className="hover:text-[#2B5F3A] transition-colors">
                    Products
                </button>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
                <button onClick={handleBack} className="hover:text-[#2B5F3A] transition-colors capitalize">
                    {category}
                </button>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
                <span className="text-[#2B5F3A] font-medium truncate max-w-[200px]">
                    {product_title}
                </span>
            </nav>

            {/* Back Button - Mobile Only */}
            <button 
                onClick={handleBack}
                className="lg:hidden flex items-center gap-2 text-gray-600 hover:text-[#2B5F3A] transition-colors mb-4"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
                Back to {category}
            </button>

            {/* Main Product Section */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-8">
                    {/* Product Images */}
                    <div className="space-y-4">
                        <div className="bg-gradient-to-br from-[#E8F0E9] to-[#C0DEC5]/30 rounded-2xl p-8 flex items-center justify-center">
                            <img 
                                src={imageUrl(selectedImage || product_image)}
                                alt={product_title}
                                className="max-h-[400px] w-auto object-contain transition-transform duration-500 hover:scale-110"
                            />
                        </div>
                        
                        {/* Thumbnail Gallery - if multiple images exist */}
                        {product.images && product.images.length > 1 && (
                            <div className="flex gap-2 overflow-x-auto pb-2">
                                {[product_image, ...product.images].map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(img)}
                                        className={`flex-shrink-0 w-20 h-20 rounded-lg border-2 transition-all duration-200 overflow-hidden
                                            ${selectedImage === img 
                                                ? 'border-[#2B5F3A] shadow-md' 
                                                : 'border-gray-200 hover:border-[#2B5F3A]/50'
                                            }`}
                                    >
                                        <img src={img} alt={`${product_title} view ${idx + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Details */}
                    <div className="space-y-6">
                        {/* Stock Status */}
                        <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                inStock 
                                    ? 'bg-[#2B5F3A] text-white' 
                                    : 'bg-gray-200 text-gray-600'
                            }`}>
                                {inStock ? '✓ In Stock' : '✗ Out of Stock'}
                            </span>
                            {rating && (
                                <div className="flex items-center gap-1">
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                className={`w-4 h-4 ${
                                                    i < rating
                                                        ? 'text-yellow-400'
                                                        : 'text-gray-300'
                                                }`}
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <span className="text-sm text-gray-600">({rating})</span>
                                </div>
                            )}
                        </div>

                        {/* Title and Price */}
                        <div>
                            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
                                {product_title}
                            </h1>
                            {brand && (
                                <p className="text-gray-500 mb-2">Brand: <span className="font-medium text-gray-700">{brand}</span></p>
                            )}
                            <div className="flex items-baseline gap-4">
                                <p className="text-4xl font-bold text-[#2B5F3A]">
                                    ${price}
                                    <span className="text-lg font-normal text-gray-400 ml-2">USD</span>
                                </p>
                                {warranty && (
                                    <span className="text-sm text-gray-500">{warranty} warranty</span>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        <div className="border-t border-b border-gray-100 py-4">
                            <h2 className="text-lg font-semibold text-gray-800 mb-2">Description</h2>
                            <p className="text-gray-600 leading-relaxed">{description}</p>
                        </div>

                        {/* Specifications */}
                        {Specification && (
                            <div>
                                <h2 className="text-lg font-semibold text-gray-800 mb-3">Specifications</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    {Array.isArray(Specification) ? (
                                        Specification.map((spec, idx) => (
                                            <div key={idx} className="flex items-start gap-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#2B5F3A] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                </svg>
                                                <span className="text-sm text-gray-600">{spec}</span>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-gray-600">{Specification}</p>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Additional Details */}
                        {(color || dimensions || weight) && (
                            <div className="grid grid-cols-2 gap-4 bg-gray-50 rounded-xl p-4">
                                {color && (
                                    <div>
                                        <p className="text-sm text-gray-500">Color</p>
                                        <p className="font-medium text-gray-800">{color}</p>
                                    </div>
                                )}
                                {dimensions && (
                                    <div>
                                        <p className="text-sm text-gray-500">Dimensions</p>
                                        <p className="font-medium text-gray-800">{dimensions}</p>
                                    </div>
                                )}
                                {weight && (
                                    <div>
                                        <p className="text-sm text-gray-500">Weight</p>
                                        <p className="font-medium text-gray-800">{weight}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Quantity Selector and Actions */}
                        <div className="space-y-4 pt-4">
                            <div className="flex items-center gap-4">
                                <span className="text-gray-700">Quantity:</span>
                                <div className="flex items-center border-2 border-gray-200 rounded-xl">
                                    <button
                                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                        className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                                        disabled={!inStock}
                                    >
                                        -
                                    </button>
                                    <span className="px-4 py-1 border-x-2 border-gray-200 font-medium">
                                        {quantity}
                                    </span>
                                    <button
                                        onClick={() => setQuantity(q => q + 1)}
                                        className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                                        disabled={!inStock}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={!inStock}
                                    className={`flex-1 btn border-2 rounded-xl py-3 transition-all duration-300
                                        ${inStock 
                                            ? 'border-[#2B5F3A] text-[#2B5F3A] hover:bg-[#E8F0E9] hover:border-[#1E4A2A]' 
                                            : 'border-gray-200 text-gray-400 cursor-not-allowed'
                                        }`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    Add to Cart
                                </button>
                                
                                <button
                                    onClick={handleBuyNow}
                                    disabled={!inStock}
                                    className={`flex-1 btn bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] text-white border-0 rounded-xl py-3 
                                        ${inStock 
                                            ? 'hover:from-[#1E4A2A] hover:to-[#3D7A4A] shadow-md hover:shadow-xl transform hover:-translate-y-1' 
                                            : 'opacity-50 cursor-not-allowed'
                                        } transition-all duration-300`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l2-2m-2 2l2 2m-2-2v6m12-6l2-2m0 0l2-2m-2 2l2 2m-2-2v6M9 6h6M9 12h6M9 18h6" />
                                    </svg>
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Details;