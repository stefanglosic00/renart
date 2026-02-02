import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart, Truck, Phone } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, addToCart } = useStore();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 500 ? 0 : 50; // Free delivery over 500 RON

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 bg-gray-50">
        <div className="max-w-md mx-auto flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <ShoppingCart className="w-10 h-10 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Coșul tău este gol</h2>
          <p className="text-gray-500 text-sm mb-8">Adaugă produse din magazin pentru a continua</p>
          <Link 
            to="/" 
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Înapoi la produse
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Coșul de cumpărături</h1>
          <p className="text-gray-500 mt-1">{cart.length} produse în coș</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* --- LEFT: CART ITEMS --- */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div 
                    key={item.cartId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center gap-4 p-4 border-b border-gray-100 last:border-0"
                  >
                    {/* Image */}
                    <div className="w-20 h-20 shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                      <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                    </div>
                    
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 truncate">{item.name}</h4>
                      <p className="text-sm text-gray-500">{item.size}</p>
                      <p className="text-blue-600 font-semibold mt-1">{item.price} RON</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => {
                          if (item.quantity > 1) {
                            addToCart(item, item.size, item.price, item.quantity - 1);
                          } else {
                            removeFromCart(item.cartId);
                          }
                        }}
                        className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-10 text-center font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => addToCart(item, item.size, item.price, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Total & Remove */}
                    <div className="flex items-center gap-4">
                      <p className="font-bold text-gray-900 min-w-[80px] text-right">
                        {item.price * item.quantity} RON
                      </p>
                      <button 
                        onClick={() => removeFromCart(item.cartId)}
                        className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Continue Shopping */}
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 mt-6 text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Continuă cumpărăturile
            </Link>
          </div>

          {/* --- RIGHT: SUMMARY --- */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Sumar comandă</h3>
              
              <div className="space-y-4 border-b border-gray-100 pb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium">{subtotal} RON</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Livrare</span>
                  <span className="font-medium">
                    {deliveryFee === 0 ? (
                      <span className="text-green-600">Gratuită</span>
                    ) : (
                      `${deliveryFee} RON`
                    )}
                  </span>
                </div>
                {subtotal < 500 && (
                  <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 p-3 rounded-lg">
                    <Truck size={16} />
                    Adaugă {500 - subtotal} RON pentru livrare gratuită
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center py-6">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-blue-600">{subtotal + deliveryFee} RON</span>
              </div>

              <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors">
                Continuă spre finalizare <ArrowRight size={18} />
              </button>
              
              {/* Contact Info */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Ai nevoie de ajutor?</p>
                <div className="flex items-center gap-2 text-blue-600">
                  <Phone size={16} />
                  <span className="font-medium">0740 383 511</span>
                </div>
              </div>
              
              <p className="text-xs text-center text-gray-400 mt-4">
                Prețurile includ TVA. Livrare în București și Ilfov.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
