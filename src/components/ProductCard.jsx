import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart } from 'lucide-react';
import { useStore } from '../store';

const ProductCard = ({ product, index }) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.find(item => item.id === product.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0].name, product.sizes[0].price);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-gray-100">
            <img
              src={product.image}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              alt={product.name}
            />
            
            {/* Category Badge */}
            <span className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-yellow-600 rounded-full">
              {product.category}
            </span>

            {/* Wishlist Button */}
            <button
              onClick={handleToggleWishlist}
              className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                isWishlisted 
                  ? 'bg-red-50 text-red-500' 
                  : 'bg-white/90 text-gray-400 hover:text-red-500'
              }`}
            >
              <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
            </button>

            {/* Quick Add Button */}
            <div className="absolute bottom-3 left-3 right-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <button
                onClick={handleQuickAdd}
                className="w-full py-2.5 bg-yellow-500 text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-yellow-600 transition-colors"
              >
                <ShoppingCart size={16} /> Adaugă rapid
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-bold text-gray-900 text-base md:text-lg leading-tight group-hover:text-yellow-600 transition-colors">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
              {product.description}
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-lg font-bold text-yellow-600">
                {product.sizes[0].price} RON
              </span>
              <span className="text-xs text-gray-400">
                {product.sizes.length} variante
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
