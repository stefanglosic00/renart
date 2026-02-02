import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Heart, X } from 'lucide-react';

export default function Toast({ message, type, isVisible, onClose }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000); // Auto-close after 3s
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, scale: 0.9, x: "-50%" }}
          className="fixed bottom-10 left-1/2 z-[100] min-w-[300px]"
        >
          <div className="bg-atelier-dark text-white px-6 py-4 flex items-center justify-between shadow-2xl border border-white/10 backdrop-blur-md">
            <div className="flex items-center gap-3">
              {type === 'wishlist' ? (
                <Heart size={14} className="text-atelier-gold fill-current" />
              ) : (
                <Check size={14} className="text-atelier-gold" />
              )}
              <span className="text-[10px] uppercase tracking-[0.2em] font-light">
                {message}
              </span>
            </div>
            <button onClick={onClose} className="opacity-50 hover:opacity-100 transition">
              <X size={12} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
