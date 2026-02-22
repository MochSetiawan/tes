import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary-400">🦑</div>
            <span className="text-xl font-bold text-gray-800">KrakenPot.net</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-600 hover:text-primary-400 transition">
              Home
            </Link>
            <Link to="/#pricing" className="text-gray-600 hover:text-primary-400 transition">
              Pricing
            </Link>
            <Link to="/dashboard" className="text-gray-600 hover:text-primary-400 transition">
              Dashboard
            </Link>
            <Link to="/login" className="text-gray-600 hover:text-primary-400 transition">
              Login
            </Link>
          </div>

          {/* Desktop CTA + Hamburger */}
          <div className="flex items-center space-x-3">
            <Link
              to="/payment"
              className="hidden sm:inline-block bg-primary-400 hover:bg-primary-500 text-white px-6 py-2 rounded-lg font-medium transition"
            >
              Buy Package
            </Link>

            {/* Hamburger Button (mobile only) */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-gray-100 transition"
              aria-label="Toggle menu"
            >
              <span className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`block w-6 h-0.5 bg-gray-700 mt-1.5 transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-gray-700 mt-1.5 transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-80 mt-4' : 'max-h-0'}`}>
          <div className="flex flex-col space-y-1 pb-4 border-t border-gray-100 pt-4">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-400 rounded-lg transition"
            >
              Home
            </Link>
            <Link
              to="/#pricing"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-400 rounded-lg transition"
            >
              Pricing
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-400 rounded-lg transition"
            >
              Dashboard
            </Link>
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-400 rounded-lg transition"
            >
              Login
            </Link>
            <Link
              to="/payment"
              onClick={() => setIsOpen(false)}
              className="mx-4 mt-2 bg-primary-400 hover:bg-primary-500 text-white px-6 py-3 rounded-lg font-medium transition text-center"
            >
              Buy Package
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;