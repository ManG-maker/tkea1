import { NavLink } from "react-router-dom";
import { useState } from "react";
import { imageUrl } from "../../lib/catalogApi";

const AllProduct = ({ product }) => {
    const { product_id, product_title, product_image, price, rating, inStock } = product;
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);

    return (
        <div className="group relative max-w-sm w-full mx-auto sm:mx-0 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100 hover:border-[#2B5F3A]/20">
            {/* Hover effect overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B5F3A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            
            {/* Image Container */}
            <figure className="relative w-full aspect-[4/3] bg-gradient-to-br from-[#E8F0E9] to-[#C0DEC5]/30 flex items-center justify-center p-4 overflow-hidden">
                {!isImageLoaded && !imageError && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 border-3 border-[#2B5F3A]/20 border-t-[#2B5F3A] rounded-full animate-spin"></div>
                    </div>
                )}
                
                {imageError ? (
                    <div className="text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#2B5F3A]/30 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="text-sm text-gray-400">Image unavailable</p>
                    </div>
                ) : (
                    <img
                        src={imageUrl(product_image)}
                        alt={product_title}
                        className={`max-h-full max-w-full object-contain transition-all duration-500 group-hover:scale-110 ${
                            isImageLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                        onLoad={() => setIsImageLoaded(true)}
                        onError={() => setImageError(true)}
                        loading="lazy"
                    />
                )}

                {/* Stock Status Badge */}
                {inStock !== undefined && (
                    <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-semibold shadow-lg backdrop-blur-sm
                        ${inStock 
                            ? 'bg-[#2B5F3A] text-white' 
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                        {inStock ? 'In Stock' : 'Out of Stock'}
                    </div>
                )}
            </figure>

            {/* Content Container */}
            <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                <div>
                    {/* Product Title with line clamp */}
                    <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-[#2B5F3A] transition-colors duration-200">
                        {product_title}
                    </h2>

                    {/* Rating Stars (if available) */}
                    {rating && (
                        <div className="flex items-center gap-1 mb-2">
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
                            <span className="text-xs text-gray-500 ml-1">({rating})</span>
                        </div>
                    )}

                    {/* Price with styling */}
                    <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-sm text-gray-500">Price:</span>
                        <p className="text-2xl font-bold text-[#2B5F3A]">
                            ${price}
                            <span className="text-sm font-normal text-gray-400 ml-1">USD</span>
                        </p>
                    </div>
                </div>

                {/* View Details Button */}
                <div className="pt-4 mt-auto">
                    <NavLink to={`/details/${product_id}`} className="block">
                        <button 
                            className={`w-full btn rounded-xl transition-all duration-300 transform hover:-translate-y-1
                                ${inStock === false 
                                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed hover:bg-gray-200 hover:-translate-y-0' 
                                    : 'bg-gradient-to-r from-[#2B5F3A] to-[#4A8E5A] hover:from-[#1E4A2A] hover:to-[#3D7A4A] text-white border-0 shadow-md hover:shadow-xl'
                                }`}
                            disabled={inStock === false}
                        >
                            {inStock === false ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                                    </svg>
                                    Out of Stock
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-2">
                                    View Details
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </span>
                            )}
                        </button>
                    </NavLink>
                </div>
            </div>
        </div>
    );
};

import { memo } from 'react';

export default memo(AllProduct);