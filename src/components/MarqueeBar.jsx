import React from 'react';
import { motion } from 'framer-motion';

const MarqueeBar = () => {
  const text = "FREE SHIPPING OVER ₹2,999 • NEW ARRIVALS WEEKLY • HANDCRAFTED QUALITY • WEAR THE DIFFERENCE • ";
  const repeatText = text.repeat(4);

  return (
    <div className="bg-black py-3 overflow-hidden border-y border-white/10">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20
          }}
          className="flex whitespace-nowrap text-white text-xs sm:text-sm tracking-[0.2em] uppercase font-medium"
        >
          <span className="mx-4">{repeatText}</span>
        </motion.div>
      </div>
    </div>
  );
};

export default MarqueeBar;
