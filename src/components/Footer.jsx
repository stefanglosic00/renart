import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  
  return (
    <footer className="bg-construction-darkBlue text-white py-16 px-6 border-t-4 border-construction-yellow">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Company Info with Logo */}
        <div className="space-y-6">
          <Link to="/">
            <img src="/logo_footer.png" alt="REN ART DESIGN" className="h-16 w-auto" />
          </Link>
          <p className="text-sm text-gray-300 leading-relaxed max-w-xs">
            Partenerul tău de încredere în construcții. Furnizăm materiale siderurgice, zidărie și sisteme de împrejmuire la cele mai bune prețuri.
          </p>
          <Link to="/about" className="inline-block text-construction-yellow hover:text-white transition text-sm font-bold uppercase tracking-widest">
            Despre Noi →
          </Link>
        </div>
        
        {/* Categories */}
        <div className="flex flex-col gap-4">
          <h5 className="text-construction-yellow font-bold uppercase tracking-widest mb-2 text-sm">Categorii</h5>
          <Link to="/" className="hover:text-construction-yellow transition text-sm">Materiale Siderurgice</Link>
          <Link to="/" className="hover:text-construction-yellow transition text-sm">Zidărie (BCA/Cărămidă)</Link>
          <Link to="/" className="hover:text-construction-yellow transition text-sm">Acoperișuri</Link>
          <Link to="/" className="hover:text-construction-yellow transition text-sm">Plasă & Împletituri</Link>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <h5 className="text-construction-yellow font-bold uppercase tracking-widest mb-2 text-sm">Contact Depozit</h5>
          <div className="flex items-center gap-3">
            <Phone size={18} className="text-construction-yellow"/> 
            <span className="text-lg font-bold">0740 383 511</span>
          </div>
          <p className="flex items-center gap-3 text-sm text-gray-300">
            <MapPin size={18} className="text-construction-yellow"/> 
            <span>Locație Depozit (Vezi harta)</span>
          </p>
          <p className="flex items-center gap-3 text-sm text-gray-300">
            <Clock size={18} className="text-construction-yellow"/> 
            <span>Luni - Sâmbătă: 08:00 - 18:00</span>
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col items-center gap-4">
        <p className="text-[10px] uppercase tracking-widest text-white">© 2026 Ren Art Design</p>
        <a 
          href="https://sky.ro" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-[10px] uppercase tracking-widest text-white flex flex-col items-center gap-2 hover:opacity-70 transition"
        >
          <span>Crafted in the clouds by</span>
          <img src="/skyro.png" alt="SkyRo" className="h-6 w-auto" />
        </a>
      </div>
    </footer>
  );
}
