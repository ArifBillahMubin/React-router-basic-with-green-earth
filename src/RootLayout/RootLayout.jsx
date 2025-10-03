import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../Components/Footer';
import LoaderSpinner from '../Components/LoaderSpinner';

const RootLayout = () => {
    const navigation = useNavigation();
    return (
        <div>
            <nav>
                <Navbar></Navbar>
            </nav>
            {
                navigation?.state === 'idle' ? <main className='min-h-[calc(100vh-285px)]'>
                    <Outlet></Outlet>
                </main> : <LoaderSpinner></LoaderSpinner>
            }
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default RootLayout;