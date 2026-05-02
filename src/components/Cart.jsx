import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { isCartOpen, closeCart, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  const formattedTotal = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(cartTotal);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeOut' }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[101] flex flex-col"
          >
            {/* Cart Header */}
            <div className="flex items-center justify-between p-6 border-b border-black/10">
              <h2 className="text-xl font-serif tracking-widest text-black flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" /> YOUR BAG
              </h2>
              <button onClick={closeCart} className="text-black hover:text-gold transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-neutral-500 space-y-4">
                  <ShoppingBag className="w-12 h-12 opacity-20" />
                  <p className="text-sm uppercase tracking-widest">Your bag is empty</p>
                  <button onClick={closeCart} className="mt-4 px-8 py-3 bg-black text-white text-sm uppercase tracking-widest hover:bg-neutral-800 transition-colors">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-24 h-32 bg-neutral-100 overflow-hidden flex-shrink-0">
                      <img src={item.imageFallback} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium text-black pr-4">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-neutral-400 hover:text-black">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-gold font-serif italic mt-1">{item.price}</p>
                      </div>
                      <div className="flex items-center gap-4 mt-4">
                        <div className="flex items-center border border-black/20">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-neutral-100">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-neutral-100">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-black/10 p-6 bg-neutral-50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-sm uppercase tracking-widest font-semibold">Subtotal</span>
                  <span className="text-xl font-serif text-black">{formattedTotal}</span>
                </div>
                <p className="text-xs text-neutral-500 mb-6 text-center">Shipping & taxes calculated at checkout.</p>
                <button className="w-full bg-black text-white py-4 text-sm font-medium tracking-widest uppercase hover:bg-gold hover:text-white transition-colors duration-300">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
