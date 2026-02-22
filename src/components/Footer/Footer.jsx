import React from 'react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer className="bg-base-200 mt-12 py-8">
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                <div className="flex items-start gap-4">
                    <img src="/assets/20260221_141429.jpg" alt="Thierry Mboutcheka" className="w-16 h-16 rounded-full object-cover shadow" />
                    <div>
                        <h3 className="font-bold">Thierry Mboutcheka</h3>
                        <p className="text-sm text-gray-600">Founder  Korean imports to Cameroon</p>
                        <a href="tel:+821068879685" className="text-sm text-primary block mt-1">+82 10 6887 9685</a>
                        <a href="https://wa.me/821068879685" target="_blank" rel="noopener noreferrer" className="text-sm text-green-600 block">WhatsApp</a>
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold mb-2">Quick Links</h4>
                    <ul className="text-sm space-y-1">
                        <li><NavLink to="/" className="link link-hover">Home</NavLink></li>
                        <li><NavLink to="/category/mobiles-tablets" className="link link-hover">Mobiles & Tablets</NavLink></li>
                        <li><NavLink to="/category/televisions" className="link link-hover">Televisions</NavLink></li>
                        <li><NavLink to="/category/laptops" className="link link-hover">Laptops</NavLink></li>
                        <li><NavLink to="/category/washing-machines" className="link link-hover">Washing Machines</NavLink></li>
                        <li><NavLink to="/contact" className="link link-hover">Contact</NavLink></li>
                        <li><NavLink to="/terms" className="link link-hover">Terms & Conditions</NavLink></li>
                        <li><NavLink to="/privacy" className="link link-hover">Privacy Policy</NavLink></li>
                        <li><NavLink to="/q-and-a" className="link link-hover">Q&amp;A</NavLink></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-2">Support</h4>
                    <p className="text-sm">We ship Korean tech to African customers, with local support focused on Cameroon. For quickest response contact Thierry on WhatsApp.</p>
                    <p className="text-sm mt-2">Business hours: Mon–Sat, 09:00–18:00 (KST)</p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 mt-6 text-center text-xs text-gray-500">
                <div className="flex items-center justify-between">
                    <div>© {year} Tkea237  All rights reserved.</div>
                    <div>
                        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="btn btn-ghost btn-sm" aria-label="Back to top">Back to top ↑</button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;