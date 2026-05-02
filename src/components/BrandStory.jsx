import React from 'react';
import { motion } from 'framer-motion';

const BrandStory = () => {
  return (
    <section className="py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left - Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-[#F5F5F5] relative overflow-hidden group shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1550614000-4b95d4662247?q=80&w=1000&auto=format&fit=crop" 
                alt="Craftsmanship"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out z-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10" />
              
              <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-20 p-12 text-center">
                <span className="text-white font-serif text-2xl md:text-3xl tracking-widest leading-loose">
                  "Every piece is designed<br/>with intention."
                </span>
              </div>
            </div>
            {/* Decorative Gold Elements */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 border-b-2 border-r-2 border-gold pointer-events-none hidden md:block" />
          </motion.div>

          {/* Right - Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-start"
          >
            <span className="text-gold text-xs tracking-[0.3em] font-semibold uppercase block mb-6">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-black leading-tight mb-8">
              Born from a Belief That Style Should Last
            </h2>
            <p className="text-neutral-600 text-lg leading-relaxed font-light mb-10">
              LuxeWear was founded on one simple idea — that premium clothing 
              shouldn't cost a fortune, but it should feel like it does. Every piece is 
              designed with intention, crafted with care, and built to outlast trends.
            </p>
            <a 
              href="#" 
              className="group flex items-center text-black text-sm uppercase tracking-widest font-medium relative pb-2"
            >
              Read Our Story
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold origin-left transform scale-x-100 transition-transform duration-300 group-hover:scale-x-0" />
              <span className="absolute bottom-0 right-0 w-full h-[1px] bg-black origin-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BrandStory;
