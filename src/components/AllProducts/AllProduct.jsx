import { NavLink } from "react-router-dom";
const AllProduct = ({ product }) => {
    const { product_id, product_title, product_image, price } = product;

    return (
        <div className="max-w-sm w-full mx-auto sm:mx-0 bg-white rounded-xl shadow hover:shadow-md transition overflow-hidden flex flex-col h-full">
            <figure className="w-full aspect-[4/3] bg-gray-50 flex items-center justify-center p-3">
                <img
                    src={product_image}
                    alt={product_title}
                    className="max-h-full max-w-full object-contain"
                />
            </figure>
            <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                    <h2 className="text-lg font-semibold mb-2 line-clamp-2">{product_title}</h2>
                    <p className="text-gray-700 mb-3">Price: <span className="font-medium">${price}</span></p>
                </div>
                <div className="pt-2">
                    <NavLink to={`/details/${product_id}`}> <button className="btn btn-primary w-full">View Details</button></NavLink>
                </div>
            </div>
        </div >

    );
};

export default AllProduct;
