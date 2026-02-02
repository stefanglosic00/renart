import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X } from 'lucide-react';
import { useStore } from '../store';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const cart = useStore((state) => state.cart);
  
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinkStyles = ({ isActive }) => 
    `hover:text-construction-yellow font-bold uppercase text-xs tracking-widest transition-colors ${isActive ? 'text-construction-yellow' : 'text-white'}`;

  return (
    <nav className="fixed w-full z-50 bg-construction-blue border-b-4 border-construction-yellow shadow-lg top-0">
      {/* Top Bar for Phone */}
      <div className="bg-construction-darkBlue py-1 px-4 text-center md:text-right">
        <a href="tel:0720088880" className="text-white text-[10px] md:text-xs font-bold tracking-widest hover:text-construction-yellow transition">
          COMENZI TELEFONICE: 0720 088 880
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex justify-between items-center">
        {/* Logo Area */}
        <Link to="/" className="flex items-center gap-3 group">
           <img src="/logo_footer.png" alt="REN ART DESIGN SRL" className="h-10 md:h-16 w-auto" />
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Caută produse..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-10 bg-white/10 border border-white/20 rounded text-white placeholder-white/60 text-sm focus:outline-none focus:border-construction-yellow transition"
            />
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60" />
          </div>
        </div>

        {/* Mobile Menu Toggle & Cart Icon */}
        <div className="flex items-center gap-4">
          {/* Search Icon - Mobile only */}
          <button 
            className="md:hidden text-white p-2 bg-white/10 rounded-full hover:bg-construction-yellow hover:text-construction-blue transition"
            onClick={() => setIsMenuOpen(true)}
          >
            <Search size={20} />
          </button>

          <Link to="/cart" className="relative cursor-pointer group flex items-center gap-2">
            <div className="p-2 bg-white/10 rounded-full group-hover:bg-construction-yellow group-hover:text-construction-blue transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white group-hover:text-construction-blue">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </div>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-construction-blue">
                {cartCount}
              </span>
            )}
          </Link>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-construction-dark z-[60] flex flex-col p-8 pt-20"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-white font-bold text-xl">MENIU</span>
              <button className="text-white" onClick={() => setIsMenuOpen(false)}>
                <X size={28} />
              </button>
            </div>
            <div className="flex flex-col gap-6 text-white text-xl font-bold tracking-widest">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>MATERIALE</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)}>DESPRE NOI</Link>
              <Link to="/cart" onClick={() => setIsMenuOpen(false)}>COȘ CUMPĂRĂTURI</Link>
              <a href="tel:0720088880" className="text-construction-yellow mt-8">SUNĂ: 0720 088 880</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
