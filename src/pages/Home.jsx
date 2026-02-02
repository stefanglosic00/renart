import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import { PRODUCTS } from '../data/products';

export default function Home() {
  const [activePopularIndex, setActivePopularIndex] = useState(0);
  const [activeMaterialIndex, setActiveMaterialIndex] = useState(0);

  // Helper to update state on scroll
  const handleScroll = (e, setIndex, cardWidthDivisor = 1) => {
    const scrollPosition = e.target.scrollLeft;
    const itemWidth = e.target.firstChild?.offsetWidth || e.target.offsetWidth; 
    const newIndex = Math.round(scrollPosition / itemWidth);
    setIndex(newIndex);
  };

  const popularProducts = PRODUCTS.filter(p => p.id >= 5 && p.id <= 8);
  const constructionProducts = PRODUCTS.filter(p => p.id >= 1 && p.id <= 4);

  return (
    <div className="bg-construction-gray">
      <Hero />

      {/* --- PRODUSE POPULARE SECTION (1 per page) --- */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8 md:mb-16 px-6 md:px-0">
            <div>
              <h2 className="font-sans font-black text-2xl md:text-4xl text-construction-dark uppercase">
                Produse Populare
              </h2>
            </div>
            <button className="text-[10px] uppercase tracking-widest border-b border-construction-dark pb-1">
              Explorează tot
            </button>
          </div>

          <div className="relative">
            <div 
              onScroll={(e) => handleScroll(e, setActivePopularIndex)}
              className="flex md:grid md:grid-cols-4 gap-0 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide pb-4 md:pb-0"
            >
              {popularProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="group cursor-pointer min-w-full md:min-w-auto snap-center px-6 md:px-0"
                >
                  <motion.div whileHover={{ y: -8 }}>
                    <div className="aspect-square overflow-hidden bg-construction-gray mb-4 md:mb-6 relative border-2 border-construction-dark/10">
                      <img
                        src={product.image}
                        className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700"
                        alt={product.name}
                      />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-sans font-bold text-lg md:text-xl text-construction-dark truncate">
                        {product.name}
                      </h4>
                      <p className="text-[10px] font-bold tracking-[0.2em] text-construction-dark uppercase">
                        {product.price} RON
                      </p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>

            <div className="flex md:hidden justify-center gap-2 mt-4">
              {popularProducts.map((_, index) => (
                <div 
                  key={index}
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    index === activePopularIndex ? 'bg-construction-blue w-6' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- CATEGORII SECTION --- */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-construction-gray">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 md:mb-16">
            <h2 className="font-sans font-black text-2xl md:text-4xl text-construction-dark uppercase">
              Categorii
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[
              { name: 'Metalurgice', image: '/categorii/metalurgie.JPG', desc: 'Țeavă, Oțel' },
              { name: 'Armături', image: '/categorii/armaturi.jpg', desc: 'Fier Beton' },
              { name: 'Acoperiș', image: '/categorii/acoperis.jpg', desc: 'Tablă Cutată' },
              { name: 'Zidărie', image: '/categorii/zidarie.jpg', desc: 'Ciment, BCA' }
            ].map((category, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                <div className="aspect-square overflow-hidden bg-white mb-3 md:mb-6 relative border-2 border-construction-dark/10">
                  <img
                    src={category.image}
                    className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700"
                    alt={category.name}
                  />
                </div>
                <div className="space-y-1 md:space-y-2 text-center">
                  <h4 className="font-sans font-bold text-sm md:text-2xl text-construction-dark uppercase">
                    {category.name}
                  </h4>
                  <p className="text-[8px] md:text-[10px] tracking-widest text-gray-500 uppercase">
                    {category.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- MATERIALE DE CONSTRUCȚII SECTION (2 per page) --- */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8 md:mb-16 px-6 md:px-0">
            <div>
              <h2 className="font-sans font-black text-2xl md:text-4xl text-construction-dark uppercase">
                Materiale de Construcții
              </h2>
            </div>
            <button className="text-[10px] uppercase tracking-widest border-b border-construction-dark pb-1">
              Explorează tot
            </button>
          </div>

          <div className="relative">
            <div 
              onScroll={(e) => handleScroll(e, setActiveMaterialIndex)}
              className="flex md:grid md:grid-cols-4 gap-0 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide pb-4 md:pb-0"
            >
              {constructionProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="group cursor-pointer min-w-[50%] md:min-w-auto snap-start px-2 md:px-0"
                >
                  <motion.div whileHover={{ y: -8 }}>
                    <div className="aspect-square overflow-hidden bg-construction-gray mb-4 md:mb-6 relative border-2 border-construction-dark/10">
                      <img
                        src={product.image}
                        className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-700"
                        alt={product.name}
                      />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-sans font-bold text-sm md:text-xl text-construction-dark truncate">
                        {product.name}
                      </h4>
                      <p className="text-[10px] font-bold tracking-[0.2em] text-construction-dark uppercase">
                        {product.price} RON
                      </p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>

            <div className="flex md:hidden justify-center gap-2 mt-4">
              {constructionProducts.map((_, index) => (
                <div 
                  key={index}
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    index === activeMaterialIndex ? 'bg-construction-blue w-6' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- BUTON FLOATING WHATSAPP --- */}
      <a 
        href="https://wa.me/40720088880" 
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat pe WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20bd5a] hover:scale-110 transition-all duration-300"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </div>
  );
}
