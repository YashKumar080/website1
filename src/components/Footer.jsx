import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gold/30 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center mb-16">
          <a href="#" className="font-serif text-3xl tracking-[0.3em] text-black mb-12">
            LUXEWEAR
          </a>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl text-center md:text-left">
            <div className="flex flex-col space-y-4 md:items-start items-center">
              <h4 className="text-xs uppercase tracking-widest text-black font-semibold mb-2">Shop</h4>
              <a href="#" className="text-sm text-neutral-500 hover:text-gold transition-colors">New Arrivals</a>
              <a href="#" className="text-sm text-neutral-500 hover:text-gold transition-colors">Best Sellers</a>
              <a href="#" className="text-sm text-neutral-500 hover:text-gold transition-colors">The Collection</a>
            </div>
            
            <div className="flex flex-col space-y-4 items-center">
              <h4 className="text-xs uppercase tracking-widest text-black font-semibold mb-2">Company</h4>
              <a href="#" className="text-sm text-neutral-500 hover:text-gold transition-colors">About Us</a>
              <a href="#" className="text-sm text-neutral-500 hover:text-gold transition-colors">Stores</a>
              <a href="#" className="text-sm text-neutral-500 hover:text-gold transition-colors">Contact</a>
            </div>
            
            <div className="flex flex-col space-y-4 md:items-end items-center">
              <h4 className="text-xs uppercase tracking-widest text-black font-semibold mb-2">Follow Us</h4>
              <a href="#" className="text-sm text-neutral-500 hover:text-gold transition-colors">Instagram</a>
              <a href="#" className="text-sm text-neutral-500 hover:text-gold transition-colors">Pinterest</a>
              <a href="#" className="text-sm text-neutral-500 hover:text-gold transition-colors">Journal</a>
            </div>
          </div>
        </div>

        <div className="border-t border-black/10 pt-8 flex flex-col items-center space-y-4">
          <p className="text-xs text-neutral-400 tracking-wider">
            © 2025 LuxeWear. All rights reserved.
          </p>
          <a 
            href="https://yashkumar.netlify.app" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-neutral-500 tracking-wider hover:text-black transition-colors border-b border-gold pb-0.5"
          >
            Site crafted by Yash Kumar
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
