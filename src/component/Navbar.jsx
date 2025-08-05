import React, { useState } from 'react';
import logo from "../assets/Xlogo.png";
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { label: 'Products', path: '/products' },
        { label: 'Ecosystem', path: '/ecosystem' },
        { label: 'Roadmap', path: '/roadmap' },
        { label: 'Tokenomics', path: '/tokenomics' },
        { label: 'Events', path: '/events' },
        { label: 'Faq', path: '/faq' },
        { label: 'Blogs', path: '/blogs' },
        { label: 'Xiocoin Backchain', path: '/xiocoin-backchain' },
    ];

    return (
        <div className="flex flex-wrap justify-between items-center w-full md:px-5 px-3 py-2 bg-black/30 shadow-md relative">
            {/* Logo */}
            <div className="flex items-center gap-2">
                <img src={logo} alt="RX Coin" className="h-10 md:h-12" />
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex gap-8 text-xs text-gray-300 font2">
                {navItems.map((item) => (
                    <Link
                        key={item.label}
                        to={item.path}
                        className="hover:text-white transition duration-300"
                    >
                        {item.label}
                    </Link>
                ))}
            </div>

            {/* Desktop Buttons */}
            <div className="items-center gap-4 text-xs md:text-sm font2 hidden lg:flex">
                <Link
                    to="/buy"
                    className="bg-gradient-to-r from-[#A863E2] to-[#2D005F] text-white px-4 py-1.5 rounded-md font-medium"
                >
                    BUY XIOCOIN
                </Link>
                <Link
                    to="/login"
                    className="bg-gradient-to-r from-[#A863E2] to-[#2D005F] text-white px-4 py-1.5 rounded-md font-medium"
                >
                    Login
                </Link>
            </div>

            {/* Hamburger Menu Icon (Mobile) */}
            <div className="lg:hidden block">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="text-white"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                >
                    {isOpen ? <X size={26} /> : <Menu size={27} />}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-black text-white p-4 flex flex-col gap-3 lg:hidden z-50 font2">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            to={item.path}
                            className="hover:text-gray-300 transition"
                            onClick={() => setIsOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}

                    {/* Mobile Buttons */}
                    <div className="flex gap-3 mt-1">
                        <Link
                            to="/buy"
                            onClick={() => setIsOpen(false)}
                            className="bg-gradient-to-r from-[#A863E2] to-[#2D005F] text-white px-2 py-1.5 rounded-md font-medium w-auto text-center"
                        >
                            BUY XIOCOIN
                        </Link>
                        <Link
                            to="/login"
                            onClick={() => setIsOpen(false)}
                            className="bg-gradient-to-r from-[#A863E2] to-[#2D005F] text-white px-2 py-1.5 rounded-md font-medium w-auto text-center"
                        >
                            Login
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;
