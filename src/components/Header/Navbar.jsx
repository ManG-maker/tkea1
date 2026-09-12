import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    
    // Sample cart data - in real app, this would come from context/state
    const cartItemsCount = 0;
    const cartSubtotal = 0;

    return (
        <nav className="navbar bg-gradient-to-r from-slate-50 to-white border-b border-slate-200/80 shadow-sm sticky top-0 z-50 backdrop-blur-lg backdrop-saturate-150">
            <div className="navbar-start">
                {/* Mobile Hamburger - refined icon and animation */}
                <div className="dropdown lg:hidden">
                    <label tabIndex={0} className="btn btn-ghost btn-circle hover:bg-slate-100 transition-all duration-300">
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            className="h-5 w-5 text-slate-600" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </label>
                    <ul 
                        tabIndex={0} 
                        className="menu menu-compact dropdown-content mt-3 p-2 shadow-lg bg-white/90 backdrop-blur-md rounded-2xl w-52 border border-slate-100 animate__animated animate__fadeInDown"
                    >
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <NavLink 
                                    to={item.path} 
                                    className={({ isActive }) => 
                                        `py-2 px-4 rounded-xl transition-all duration-200 ${
                                            isActive 
                                            ? "bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-600 font-semibold border-l-4 border-indigo-500" 
                                            : "text-slate-600 hover:bg-slate-50"
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Logo - refined sizing and hover effect */}
                <NavLink to='/' className="btn btn-ghost hover:bg-transparent px-2 transition-transform duration-300 hover:scale-105">
                    <img 
                        src="/assets/TKEAA.png" 
                        alt="Tkea Logo" 
                        // tripled height for larger logo
                        className="h-36 w-auto md:h-42" 
                    />
                </NavLink>
            </div>

            {/* Center Navigation - refined for large screens */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 space-x-1">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink 
                                to={item.path} 
                                className={({ isActive }) => 
                                    `px-4 py-2 rounded-2xl transition-all duration-200 text-sm font-medium ${
                                        isActive 
                                        ? "bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-600 shadow-sm" 
                                        : "text-slate-600 hover:bg-slate-100 hover:text-indigo-600"
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right Side - refined icons and interactions */}
            <div className="navbar-end">
                <div className="flex items-center gap-2">
                    {/* Back to Top Button - refined */}
                    <button 
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
                        aria-label="Back to top" 
                        className="btn btn-ghost btn-circle hover:bg-slate-100 transition-all duration-300 hover:-translate-y-1"
                    >
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            className="h-5 w-5 text-slate-600" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
                        </svg>
                    </button>

                    {/* Shopping Cart - refined dropdown */}
                    <div className="dropdown dropdown-end">
                        <label 
                            tabIndex={0} 
                            className="btn btn-ghost btn-circle hover:bg-slate-100 transition-all duration-300 relative"
                            onClick={() => setIsCartOpen(!isCartOpen)}
                        >
                            <div className="indicator">
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    className="h-5 w-5 text-slate-600" 
                                    fill="none" 
                                    viewBox="0 0 24 24" 
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                {cartItemsCount > 0 && (
                                    <span className="badge badge-sm indicator-item bg-indigo-500 text-white border-0">
                                        {cartItemsCount}
                                    </span>
                                )}
                            </div>
                        </label>
                        
                        {/* Cart Dropdown - refined design */}
                        {cartItemsCount > 0 ? (
                            <div
                                tabIndex={0}
                                className="card card-compact dropdown-content bg-white/90 backdrop-blur-md mt-3 w-72 shadow-xl rounded-2xl border border-slate-100 animate__animated animate__fadeInDown"
                            >
                                <NavLink to='/details' className="no-underline">
                                    <div className="card-body">
                                        <span className="text-lg font-semibold text-slate-800">
                                            {cartItemsCount} {cartItemsCount === 1 ? 'Item' : 'Items'}
                                        </span>
                                        <span className="text-indigo-600 font-medium">
                                            Subtotal: ${cartSubtotal.toFixed(2)}
                                        </span>
                                        <div className="card-actions mt-2">
                                            <button className="btn bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white border-0 w-full rounded-xl transition-all duration-300">
                                                View Cart
                                            </button>
                                        </div>
                                    </div>
                                </NavLink>
                            </div>
                        ) : (
                            <div
                                tabIndex={0}
                                className="card card-compact dropdown-content bg-white/90 backdrop-blur-md mt-3 w-64 shadow-xl rounded-2xl border border-slate-100 animate__animated animate__fadeInDown"
                            >
                                <div className="card-body items-center text-center">
                                    <svg 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        className="h-12 w-12 text-slate-300 mb-2" 
                                        fill="none" 
                                        viewBox="0 0 24 24" 
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    <span className="text-slate-600">Your cart is empty</span>
                                    <span className="text-sm text-slate-400 mb-2">Start shopping to add items</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* User Avatar - refined dropdown */}
                    <div className="dropdown dropdown-end">
                        <label 
                            tabIndex={0} 
                            className="btn btn-ghost btn-circle avatar hover:ring-2 hover:ring-indigo-200 transition-all duration-300"
                        >
                            <div className="w-10 rounded-full ring-2 ring-offset-2 ring-indigo-100">
                                <img
                                    alt="User Avatar"
                                    src="/assets/TKEA.png"
                                    className="object-cover"
                                />
                            </div>
                        </label>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-white/90 backdrop-blur-md rounded-2xl z-50 mt-3 w-56 p-2 shadow-xl border border-slate-100 animate__animated animate__fadeInDown"
                        >
                            <li className="menu-header px-4 py-2 text-sm text-slate-500 border-b border-slate-100 mb-1">
                                Account
                            </li>
                            <li>
                                <NavLink 
                                    to='/profile' 
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-200"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                    </svg>
                                    Login
                                    <span className="badge badge-sm bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-0 ml-auto">
                                        New
                                    </span>
                                </NavLink>
                            </li>
                            <li>
                                <a className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all duration-200">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                    </svg>
                                    Logout
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};

// Navigation items array for cleaner code
const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/home' },
    { name: 'Statistics', path: '/statistics' },
    { name: 'Admin', path: '/admin' },
    { name: 'Contact', path: '/contact' }
];

export default Navbar;