import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const intervalRef = useRef(null);

  const slides = [
    {
      title: "Materiale de Construcții",
      subtitle: "Profesionale",
      description: "Oferim o gamă completă de materiale de construcții pentru proiecte de orice dimensiune",
      cta: "Vezi Produse",
      link: "/#oferta",
      image: "/carusel/materialeconstructii.jpg"
    },
    {
      title: "Calitate Garantată",
      subtitle: "Prețuri Competitive",
      description: "Materiale siderurgice, zidărie și sisteme de împrejmuire la cele mai bune prețuri",
      cta: "Contactează-ne",
      link: "tel:0720088880",
      image: "/carusel/calitategarantata.jpg"
    },
    {
      title: "Livrare Rapidă",
      subtitle: "În Toată Țara",
      description: "Livrăm materialele direct la șantierul tău în cel mai scurt timp",
      cta: "Comandă Acum",
      link: "tel:0720088880",
      image: "/carusel/livrare.jpg"
    }
  ];

  const resetTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [slides.length]);

  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden bg-construction-dark">
      {/* Image Background */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentSlide === index ? 1 : 0 }}
            transition={{ duration: 0.8 }}
            className={`absolute inset-0 ${currentSlide === index ? 'z-10' : 'z-0'}`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-construction-dark/90 via-construction-dark/70 to-construction-dark/50 z-20" />
      </div>

      {/* Content */}
      <div className="relative z-30 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block text-construction-yellow text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] mb-4"
            >
              {slides[currentSlide].subtitle}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="font-sans font-black text-4xl md:text-6xl lg:text-7xl text-white leading-tight mb-6 uppercase"
            >
              {slides[currentSlide].title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="text-white/90 text-sm md:text-base uppercase tracking-widest leading-relaxed mb-8"
            >
              {slides[currentSlide].description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {slides[currentSlide].link.startsWith('tel') ? (
                <a
                  href={slides[currentSlide].link}
                  className="inline-flex items-center gap-3 bg-construction-yellow text-construction-blue px-8 py-4 font-bold text-xs md:text-sm uppercase tracking-widest hover:bg-white transition-all duration-300 group"
                >
                  {slides[currentSlide].cta}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              ) : (
                <Link
                  to={slides[currentSlide].link}
                  className="inline-flex items-center gap-3 bg-construction-yellow text-construction-blue px-8 py-4 font-bold text-xs md:text-sm uppercase tracking-widest hover:bg-white transition-all duration-300 group"
                >
                  {slides[currentSlide].cta}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrentSlide(i);
              resetTimer();
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              currentSlide === i ? 'w-12 bg-construction-yellow' : 'w-3 bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 right-8 z-40 hidden md:block"
      >
        <div className="flex flex-col items-center gap-2 text-white/70">
          <span className="text-[10px] uppercase tracking-widest rotate-90 origin-center translate-y-8">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px h-12 bg-white/50"
          />
        </div>
      </motion.div>
    </section>
  );
}
