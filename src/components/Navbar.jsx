import React, { useState } from 'react';
import { Search, Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { openCart, cartCount } = useCart();

  const links = ['Collection', 'About', 'Stores', 'Contact'];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-white border-b border-black/10 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button 
                onClick={() => setIsOpen(true)}
                className="text-black p-2"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center justify-center md:justify-start flex-1 md:flex-none">
              <a href="#" className="font-serif text-2xl tracking-[0.2em] text-black">
                LUXEWEAR
              </a>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-10">
              {links.map((link) => (
                <a 
                  key={link} 
                  href="#" 
                  className="text-sm font-medium tracking-wide text-black hover:text-gold transition-colors duration-300 uppercase"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Right Side Icons & Button */}
            <div className="flex items-center space-x-6">
              <button aria-label="Search" className="text-black hover:text-gold transition-colors duration-300 hidden sm:block">
                <Search className="w-5 h-5" />
              </button>
              
              <button onClick={openCart} className="text-black hover:text-gold transition-colors duration-300 relative flex items-center">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-gold text-white font-bold text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>

              <a 
                href="#" 
                className="hidden lg:inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-none text-white bg-black hover:bg-neutral-800 transition-colors duration-300"
              >
                Shop Now
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/50 md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute top-0 left-0 bottom-0 w-[80%] max-w-sm bg-white shadow-xl flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 flex justify-between items-center border-b border-black/10">
                <span className="font-serif text-xl tracking-[0.2em] text-black">LUXEWEAR</span>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-black"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex flex-col py-6 px-6 space-y-6">
                {links.map((link) => (
                  <a 
                    key={link} 
                    href="#" 
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium tracking-wider text-black uppercase"
                  >
                    {link}
                  </a>
                ))}
                <div className="pt-6 border-t border-black/10 mt-6 flex flex-col gap-4">
                  <a 
                    href="#" 
                    className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium text-white bg-black"
                  >
                    Shop Now
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
