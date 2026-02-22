import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="text-2xl">🦑</div>
            <span className="text-lg font-bold text-gray-800">KrakenPot.net</span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-gray-600">
            <a 
              href="https://wa.me/628123456789" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-primary-400 transition flex items-center space-x-1"
            >
              <span>📱</span>
              <span>WhatsApp Support</span>
            </a>
            <a href="#" className="hover:text-primary-400 transition">
              Privacy Policy
            </a>
          </div>
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} KrakenPot.net. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
