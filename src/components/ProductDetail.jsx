import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, ChevronRight, Minus, Plus, Truck, Shield, ArrowLeft } from 'lucide-react';
import { useStore } from '../store';
import { PRODUCTS } from '../data/products';

export default function ProductDetail({ triggerToast }) {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === parseInt(id)) || PRODUCTS[0];
  
  const [selectedSize, setSelectedSize] = useState(product.sizes[0].name);
  const [quantity, setQuantity] = useState(1);
  
  const { addToCart, toggleWishlist, wishlist } = useStore();

  const currentOption = product.sizes.find(opt => opt.name === selectedSize);
  const isWishlisted = wishlist.find(item => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, currentOption.price, quantity);
    triggerToast(`Adăugat ${quantity} x ${product.name} (${selectedSize}) în coș`, "cart");
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ro-RO').format(price) + ' RON';
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-20 md:pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-8">
          <Link to="/" className="hover:text-blue-600 transition-colors">Acasă</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-blue-600 transition-colors">Produse</Link>
          <ChevronRight size={12} />
          <span className="text-gray-800 truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Back Button - Mobile */}
        <Link 
          to="/shop" 
          className="lg:hidden flex items-center gap-2 text-sm text-gray-500 mb-4 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft size={16} /> Înapoi la produse
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">

          {/* --- LEFT: PRODUCT IMAGE --- */}
          <div className="space-y-4">
            <div className="relative bg-white rounded-xl overflow-hidden shadow-sm">
              <div className="aspect-[4/3] bg-gray-100">
                <img
                  src={product.image}
                  className="w-full h-full object-contain"
                  alt={product.name}
                />
              </div>
            </div>
          </div>

          {/* --- RIGHT: PRODUCT INFO --- */}
          <div className="space-y-6">
            {/* Category Badge */}
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
              {product.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <motion.p 
                key={currentOption.price}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-blue-600"
              >
                {formatPrice(currentOption.price)}
              </motion.p>
              <span className="text-sm text-gray-500">
                {currentOption.desc}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Divider */}
            <hr className="border-gray-200" />

            {/* Size Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Selectați varianta: <span className="text-blue-600 font-semibold">{selectedSize}</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {product.sizes.map((opt) => (
                  <button 
                    key={opt.name}
                    onClick={() => setSelectedSize(opt.name)}
                    className={`py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all ${
                      selectedSize === opt.name 
                        ? 'border-blue-600 bg-blue-50 text-blue-700' 
                        : 'border-gray-200 hover:border-gray-300 text-gray-700 bg-white'
                    }`}
                  >
                    {opt.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">Cantitate</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 rounded-lg bg-white">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-16 text-center font-semibold text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                <span className="text-sm text-gray-500">
                  Total: <span className="font-semibold text-gray-900">{formatPrice(currentOption.price * quantity)}</span>
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-blue-600 text-white py-4 px-6 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                <ShoppingCart size={20} /> 
                Adaugă în coș
              </button>
              
              <button 
                onClick={() => {
                  const willBeAdded = !wishlist.find(i => i.id === product.id);
                  toggleWishlist(product);
                  triggerToast(willBeAdded ? "Adăugat la favorite" : "Eliminat de la favorite", "wishlist");
                }}
                className={`p-4 rounded-xl border-2 transition-all ${
                  isWishlisted 
                    ? 'border-red-200 bg-red-50 text-red-500' 
                    : 'border-gray-200 hover:border-gray-300 text-gray-600 bg-white'
                }`}
              >
                <Heart size={22} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Features */}
            <div className="bg-white rounded-xl p-5 space-y-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Truck className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Livrare în București și Ilfov</p>
                  <p className="text-sm text-gray-500">Transport gratuit pentru comenzi peste 500 RON</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Calitate garantată</p>
                  <p className="text-sm text-gray-500">Produse certificate pentru construcții</p>
                </div>
              </div>
            </div>

            {/* Specs Table */}
            {product.sizes.length > 0 && (
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-3">Variante disponibile</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left py-2 font-medium text-gray-600">Variantă</th>
                        <th className="text-left py-2 font-medium text-gray-600">Preț</th>
                        <th className="text-left py-2 font-medium text-gray-600">Detalii</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.sizes.map((size) => (
                        <tr key={size.name} className="border-b border-gray-50">
                          <td className="py-3 font-medium">{size.name}</td>
                          <td className="py-3 text-blue-600 font-semibold">{formatPrice(size.price)}</td>
                          <td className="py-3 text-gray-500">{size.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
