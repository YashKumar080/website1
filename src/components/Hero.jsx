import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-20 flex items-center bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center py-12 lg:py-0">
          
          {/* Left Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center max-w-xl mx-auto lg:mx-0 z-10"
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl leading-[1.1] tracking-tight mb-6">
              <span className="block font-light text-black">Luxury is not</span>
              <span className="block font-bold text-black mt-2">a price tag.</span>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg sm:text-xl text-neutral-600 mb-10 max-w-md font-light"
            >
              It's a feeling. Discover the new collection.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a 
                href="#" 
                className="inline-flex justify-center items-center px-8 py-4 bg-black text-white text-sm uppercase tracking-widest font-medium hover:bg-neutral-800 transition-colors duration-300 shadow-xl"
              >
                Shop Collection
              </a>
              <a 
                href="#" 
                className="inline-flex justify-center items-center px-8 py-4 bg-transparent border border-black text-black text-sm uppercase tracking-widest font-medium hover:bg-black hover:text-white transition-colors duration-300"
              >
                Our Story
              </a>
            </motion.div>
          </motion.div>

          {/* Right Image Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-full max-w-md lg:max-w-none mx-auto"
          >
            <div className="aspect-[3/4] bg-[#F5F5F5] w-full flex items-center justify-center relative overflow-hidden group shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
              <img 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop"
                alt="New Collection 2025" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <span className="relative z-20 text-white font-serif text-3xl md:text-4xl tracking-widest uppercase text-center px-6 leading-relaxed py-8 translate-y-24 group-hover:translate-y-20 transition-transform duration-700">
                New Collection<br/>2025
              </span>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 border-b-2 border-l-2 border-gold pointer-events-none hidden md:block" />
            <div className="absolute -top-6 -right-6 w-24 h-24 border-t-2 border-r-2 border-gold pointer-events-none hidden md:block" />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
