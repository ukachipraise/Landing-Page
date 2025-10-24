import React, { useState } from "react";
import logo from "../../assets/logo.svg";
import {FiMenu, Fix } from "react-icons/fi";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = ["Features", "Company", "Careers", "About"];

    return (
        <nav className="flex justify-between items-center py-6 px-6 md:px-16 bg-white">
            {/* Logo */}
            <div className="flex items-center gap-12">
                <img src={logo} alt="Logo" className="w-28 cusor-pointer" />
                {/* Desktop Menu*/}
                <ul className= "hidden md :flex gap-8 text gray-600">
                    {navLinks.map((link, idx) => (
                        <li key={idx} className="hover:text-black cusor-pointer transition-colors">
                            {link}
                        </li>
                    ))}
                </ul>
            </div>
            {/* Button Section */}
            <div className="hidden md:flex gap-6">
                <button className= "text-gray-600 hover:text-black">Login</button>
                <button className="border border-gray-500 rounded-xl px-5 py-2 hover:bg-gray-100">Register</button>
            </div>

            {/* Mobile Menu Button */}
            <button 
                className="md:hidden text-2xl"
                oneClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <Fix/> : <FiMenu/>}
                </button>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="absolute top-20 left-0 w-full bg-white shadow-md flex flex-col items-center gap-6 py -6 md:hidden">
                        {navLinks.map((link, idx) => (
                            <div key={idx} className="hover:text-black cursor-pointer transition-colors">
                                {link}
                            </div>
                        ))}
                        <div className="flex flex-col gap-4 mt-4">
                            <button className="text-gray-600 hover:text-black">Login</button>
                            <button className="border border-gray-500 rounded-xl px-5 py-2 hover:bg-gray-100">Register</button>
                        </div>
                    </div>
                )}
        </nav>
    );
}