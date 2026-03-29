import React from 'react';
import logo from '../assets/logo.png'
import { FaShoppingCart } from 'react-icons/fa';

const NavBar = () => {
    return (
        <div className='flex justify-between p-4 '>
            <div className='flex items-center gap-3'>
                <img src={logo} alt="log" className='w-12' />
                <h2 className='text-xl font-bold'>Ai Hub</h2>
            </div>

            <nav className='md:flex hidden'>
                <ul className='flex gap-4 items-center text-gray-500 text-lg cursor-pointer '>
                    <li>Home</li>
                    <li>About</li>
                    <li>Service</li>
                    <li>Contact</li>
                </ul>
            </nav>

            <div className='flex items-center gap-3'>
                <FaShoppingCart className='text-2xl'/>
                <button className='btn bg-red-500 rounded-xl text-white font-semibold'>Get in Touch</button>
            </div>
        </div>
    );
};

export default NavBar;