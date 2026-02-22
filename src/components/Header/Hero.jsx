import { useNavigate, NavLink } from 'react-router-dom';
import Home from '../HomePage/Home';

const Hero = () => {
    const navigate = useNavigate();

    return (
        <>
            <section className="bg-gradient-to-br from-[#9f70fd] to-[#a167ff] mb-25">
                <div className="max-w-6xl mx-auto text-center pt-5 px-4">
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                        Korean tech shipped to Africa&Cameroon
                    </h1>
                    <p className="text-gray-100 mb-6 max-w-xl mx-auto text-sm sm:text-base">
                        Authentic devices, shipped securely via Tkea237.
                    </p>

                    <div className='text-center'>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="bg-white btn btn-ghost text-purple-600 font-semibold px-6 py-2 rounded-full">
                            Shop Now
                        </button>
                        <NavLink to="/category/mobiles-tablets" className="ml-3 inline-block">
                            <button className="btn btn-primary px-4 py-2 rounded-full">Shop Mobiles</button>
                        </NavLink>
                    </div>
                    {/* Image Card */}
                    <div className="mt-10 p-1 bg-white rounded-3xl shadow-lg inline-block">
                        <img src="/assets/banner.jpg" alt="Gadget Display" className="rounded-2xl w-full max-w-5xl object-cover" />
                    </div>
                </div>

            </section>

            {/* Benefits strip: small, professional, responsive */}
            <div className="max-w-6xl mx-auto -mt-6 mb-8 px-4 sm:px-0">
                <div className="bg-white rounded-xl shadow-md p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z" />
                        </svg>
                        <div>
                            <p className="font-semibold">Trusted Korean imports</p>
                            <p className="text-sm text-gray-500">Genuine devices sourced and verified</p>
                        </div>
                    </div>

                    <div className="flex items-start sm:items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                            <p className="font-semibold">Secure shipping</p>
                            <p className="text-sm text-gray-500">Sealed packaging for safe delivery to Cameroon</p>
                        </div>
                    </div>

                    <div className="flex items-start sm:items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7h18M12 3v4m-9 8h18M12 13v8" />
                        </svg>
                        <div>
                            <p className="font-semibold">Easy support</p>
                            <p className="text-sm text-gray-500">Local assistance and returns through Tkea237</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className='w-full max-w-5xl mx-auto px-4 sm:px-0'>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
                    Upgrade Your Tech Accessorize with <br /> Gadget Heaven Accessories
                </h1>
                <div className="px-1 sm:px-0">
                    <Home />
                </div>
            </div>
        </>
    );
};

export default Hero;