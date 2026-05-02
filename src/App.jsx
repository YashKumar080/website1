import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeBar from './components/MarqueeBar';
import FeaturedCollection from './components/FeaturedCollection';
import BrandStory from './components/BrandStory';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Cart from './components/Cart';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Cart />
        <Hero />
        <MarqueeBar />
        <FeaturedCollection />
        <BrandStory />
        <Testimonials />
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
