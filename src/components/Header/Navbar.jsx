import { NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className="navbar bg-base-100 shadow-sm mb-10">
            {/* Left: Mobile hamburger + Logo */}
            <div className="navbar-start">
                <div className="dropdown lg:hidden">
                    <label tabIndex={0} className="btn btn-ghost btn-circle">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </label>
                    <ul tabIndex={0} className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
                        <li>
                            <NavLink to='/' className={({ isActive }) => isActive ? "text-primary font-bold" : ""}>
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to='/home' className={({ isActive }) => isActive ? "text-primary font-bold" : ""}>
                                Products
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to='/statistics' className={({ isActive }) => isActive ? "text-primary font-bold" : ""}>
                                Statistics
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to='/contact' className={({ isActive }) => isActive ? "text-primary font-bold" : ""}>
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                </div>

                <NavLink to='/' className="btn btn-ghost text-2xl font-extrabold tracking-wider text-primary">Tkea237</NavLink>
            </div>

            {/* Center: Nav Items for large screens */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li>
                        <NavLink to='/' className={({ isActive }) => isActive ? "text-primary font-bold" : ""}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='/home' className={({ isActive }) => isActive ? "text-primary font-bold" : ""}>
                            Products
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='/statistics' className={({ isActive }) => isActive ? "text-primary font-bold" : ""}>
                            Statistics
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='/contact' className={({ isActive }) => isActive ? "text-primary font-bold" : ""}>
                            Contact
                        </NavLink>
                    </li>
                </ul>
            </div>

            {/* Right: Cart & Avatar */}
            <div className="navbar-end">
                    <div className="flex-none">
                        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="btn btn-ghost btn-circle mr-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
                            </svg>
                        </button>
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                            <div className="indicator">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 " fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                <span className="badge badge-sm indicator-item">0</span>
                            </div>
                        </div>
                        <div
                            tabIndex={0}
                            className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow">
                            <NavLink to='/details'>
                                <div className="card-body">
                                    <span className="text-lg font-bold">1 Items</span>
                                    <span className="text-info">Subtotal: $60</span>
                                    <div className="card-actions">
                                        <button className="btn btn-primary btn-block">View cart</button>
                                    </div>
                                </div>
                            </NavLink>
                        </div>
                    </div>
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                            <div className="w-10 rounded-full">
                                <img
                                    alt="User Avatar"
                                    src="/assets/20260221_141429.jpg" />
                            </div>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <NavLink to='/profile'>
                                <li>
                                    <a className="justify-between">
                                        LogIn
                                        <span className="badge">New</span>
                                    </a>
                                </li>
                            </NavLink>
                            <li><a>Logout</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;