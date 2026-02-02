import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

const categories = ["Toate", "METALURGICE", "ARMATURI", "ACOPERIS", "ZIDARIE", "IMPREJMUIRE"];

// Category images mapping
const categoryImages = {
  "METALURGICE": "/products/metalurgie.jpg",
  "ARMATURI": "/products/armaturi.jpg",
  "ACOPERIS": "/products/acoperis.jpg",
  "ZIDARIE": "/products/zidarie.jpg",
  "IMPREJMUIRE": "/products/imprejmuire.jpg"
};

export default function Shop() {
  const [activeTab, setActiveTab] = useState("Toate");

  const filtered = activeTab === "Toate"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeTab);
  
  return (
    <section className="bg-gray-100 py-16 px-4 md:px-8" id="oferta">
      {/* Header & Filter */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 text-center md:text-left">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-yellow-600 block mb-3 font-medium">Produse</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 uppercase">
              {activeTab === "Toate" ? "Materiale de Construcții" : activeTab}
            </h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 text-xs uppercase tracking-wider border-b border-gray-300 pb-2">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-3 py-1 rounded transition-colors ${
                  activeTab === cat 
                    ? 'bg-yellow-500 text-white' 
                    : 'text-gray-500 hover:text-yellow-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Category Banner Image */}
        {activeTab !== "Toate" && categoryImages[activeTab] && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 relative rounded-xl overflow-hidden h-48 md:h-64"
          >
            <img
              src={categoryImages[activeTab]}
              alt={activeTab}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-bold">{activeTab}</h3>
              <p className="text-sm opacity-90">{filtered.length} produse disponibile</p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Nu există produse în această categorie.
        </div>
      )}
    </section>
  );
}
