import React from 'react';
import Navbar from '../Header/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from '../Footer/Footer';
import WhatsAppButton from '../Shared/WhatsAppButton';
import ScrollTopButton from '../Shared/ScrollTopButton';
import MobileBottomNav from '../Shared/MobileBottomNav';

const Root = () => {
    return (
        <div className='w-11/12 mx-auto'>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <ScrollTopButton />
            <WhatsAppButton />
            <MobileBottomNav />
            <Footer></Footer>
        </div>
    );
};

export default Root;