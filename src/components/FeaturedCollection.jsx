import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const products = [
  {
    id: 1,
    name: "The Noir Blazer",
    price: "₹8,999",
    imageFallback: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Ivory Silk Dress",
    price: "₹12,499",
    imageFallback: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Classic Wool Coat",
    price: "₹15,999",
    imageFallback: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Pleated Trousers",
    price: "₹6,499",
    imageFallback: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Cashmere Sweater",
    price: "₹10,999",
    imageFallback: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Leather Tote Bag",
    price: "₹14,999",
    imageFallback: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop",
  }
];

const FeaturedCollection = () => {
  const { addToCart } = useCart();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-gold text-xs tracking-[0.3em] font-semibold uppercase block mb-4"
          >
            The Collection
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif text-black"
          >
            Crafted for Those Who Know
          </motion.h2>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 * (index + 1) }}
              className="group flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] bg-[#F5F5F5] overflow-hidden mb-6">
                <img 
                  src={product.imageFallback} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out z-10 relative"
                />

                {/* Add to Bag Button (Hover) */}
                <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-30">
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full bg-white/95 backdrop-blur-sm text-black py-4 text-sm font-medium tracking-widest uppercase hover:bg-gold hover:text-white hover:border-gold border border-transparent transition-all duration-300 shadow-xl"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>

              {/* Product Details */}
              <div className="flex flex-col items-center text-center">
                <h3 className="text-lg font-medium text-black mb-2 tracking-wide">
                  {product.name}
                </h3>
                <span className="text-gold font-serif text-xl italic">
                  {product.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default FeaturedCollection;
