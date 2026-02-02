import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen pt-40 px-10 flex flex-col items-center justify-center bg-[#FCFAF7] text-center">
        <Heart className="w-12 h-12 text-[#C9A962] mb-6 opacity-20" />
        <h2 className="font-serif italic text-4xl mb-4">Buchetele mele preferate</h2>
        <p className="text-gray-400 text-xs tracking-[0.3em] uppercase mb-10">Florile tale speciale, la un click distanță</p>
        <Link 
          to="/"
          className="border border-[#1A1A1A] px-12 py-4 text-[10px] uppercase tracking-widest hover:bg-[#1A1A1A] hover:text-white transition-all"
        >
          Înapoi la magazin
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FCFAF7] min-h-screen pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-end mb-16 border-b border-[#1A1A1A]/10 pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C9A962] block mb-2">Curatat de tine</span>
            <h1 className="font-serif italic text-5xl">Lista de dorințe</h1>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-gray-400">
            {wishlist.length} {wishlist.length === 1 ? 'Articol' : 'Articole'} salvate
          </p>
        </header>

        {/* --- WISHLIST GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
          <AnimatePresence>
            {wishlist.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/5] overflow-hidden bg-white mb-6">
                  <img 
                    src={item.image} 
                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" 
                    alt={item.name} 
                  />
                  {/* Remove Button Overlay */}
                  <button 
                    onClick={() => toggleWishlist(item)}
                    className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Content */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h4 className="font-serif italic text-2xl text-[#1A1A1A]">{item.name}</h4>
                    <p className="text-[10px] tracking-widest text-gray-400 uppercase">De la {item.price} RON</p>
                  </div>
                  
                  {/* Quick Action */}
                  <Link 
                    to="/cart"
                    onClick={() => {
                      addToCart(item, 'Clasic', item.price);
                    }}
                    className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-[#C9A962] border-b border-[#C9A962]/30 pb-1 hover:border-[#C9A962] transition-all"
                  >
                    Adaugă <ArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
