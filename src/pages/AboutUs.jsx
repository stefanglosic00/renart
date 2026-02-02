import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, CheckCircle, Hammer, Layers, Home, Shield, Truck, Lightbulb } from 'lucide-react';

export default function AboutUs() {
  return (
    <div className="bg-construction-gray min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden bg-construction-dark">
        <div className="absolute inset-0">
          <img
            src="/carusel/materialeconstructii.jpg"
            alt="Despre Ren Art Design"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-construction-dark/90 via-construction-dark/70 to-construction-dark/50" />
        </div>
        
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block text-construction-yellow text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] mb-4"
              >
                Povestea Noastră
              </motion.span>
              
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="font-sans font-black text-4xl md:text-6xl lg:text-7xl text-white leading-tight mb-6 uppercase"
              >
                Despre Noi
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="text-white/90 text-sm md:text-base uppercase tracking-widest leading-relaxed max-w-2xl"
              >
                Partenerul tău de încredere în materiale de construcții din București și Ilfov
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-construction-yellow font-bold uppercase tracking-widest text-[10px] mb-4 block">
                Cine Suntem
              </span>
              <h2 className="font-sans font-black text-4xl text-construction-dark uppercase mb-8">
                Experiență și Calitate în Construcții
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                REN ART DESIGN SRL este partenerul tău de încredere pentru materiale de construcții de calitate superioară. 
                Cu o experiență vastă în domeniu, oferim o gamă completă de materiale siderurgice, zidărie, acoperișuri și 
                sisteme de împrejmuire pentru proiecte de orice dimensiune.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 text-sm">
                Ne mândrim cu faptul că suntem alegerea preferată a constructorilor din București și Ilfov, datorită 
                calității impecabile a produselor noastre și serviciilor de livrare rapidă direct la șantier.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: '7+', label: 'Ani de experiență' },
                  { number: '5000+', label: 'Clienți mulțumiți' },
                  { number: '1000+', label: 'Proiecte finalizate' },
                  { number: '24h', label: 'Livrare rapidă' }
                ].map((stat, index) => (
                  <div key={index} className="bg-construction-gray p-4 border-l-4 border-construction-yellow">
                    <p className="font-sans font-black text-3xl text-construction-dark">{stat.number}</p>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/3] overflow-hidden bg-construction-gray border-2 border-construction-dark/10">
                <img
                  src="/carusel/calitategarantata.jpg"
                  alt="Echipa Ren Art Design"
                  className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-construction-yellow p-6 max-w-xs">
                <p className="font-sans font-black text-2xl text-construction-dark uppercase mb-1">
                  Calitate Garantată
                </p>
                <p className="text-[10px] uppercase tracking-widest text-construction-dark">
                  Prețuri Competitive
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 md:px-12 bg-construction-gray">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-construction-yellow font-bold uppercase tracking-widest text-[10px] mb-4 block">
              Ce Oferim
            </span>
            <h2 className="font-sans font-black text-4xl text-construction-dark uppercase">
              Serviciile Noastre
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Materiale Siderurgice',
                description: 'Oferim țeavă, oțel, plasă sudată și fier beton pentru structuri rezistente.',
                icon: Hammer
              },
              {
                title: 'Zidărie & BCA',
                description: 'Cărămidă, blocuri BCA și ciment pentru fundații și zidărie de calitate.',
                icon: Layers
              },
              {
                title: 'Acoperișuri',
                description: 'Tablă cutată, țiglă metalică și membrane pentru acoperișuri durabile.',
                icon: Home
              },
              {
                title: 'Sisteme Împrejmuire',
                description: 'Plasă de sârmă, garduri și împletituri pentru securizarea proprietății.',
                icon: Shield
              },
              {
                title: 'Livrare Rapidă',
                description: 'Transportăm materialele direct la șantierul tău în maxim 24 de ore.',
                icon: Truck
              },
              {
                title: 'Consultanță Tehnică',
                description: 'Sfaturi profesionale pentru alegerea materialelor potrivite proiectului tău.',
                icon: Lightbulb
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white p-8 border-2 border-construction-dark/10 hover:border-construction-yellow transition-all duration-300 group"
              >
                <service.icon size={40} className="text-construction-yellow mb-4" />
                <h3 className="font-sans font-bold text-xl text-construction-dark uppercase mb-4 group-hover:text-construction-yellow transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              
              <h2 className="font-sans font-black text-4xl text-construction-dark uppercase mb-8">
                De ce noi
              </h2>
              <div className="space-y-6">
                {[
                  'Calitate superioară a materialelor',
                  'Prețuri competitive pe piață',
                  'Livrare rapidă în București și Ilfov',
                  'Consultanță tehnică gratuită',
                  'Stoc permanent de produse',
                  'Flexibilitate în comenzi'
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <CheckCircle size={20} className="text-construction-yellow flex-shrink-0" />
                    <span className="text-gray-700 font-medium uppercase text-sm tracking-wide">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="bg-construction-darkBlue p-8 md:p-12 border-t-4 border-construction-yellow">
              <h3 className="font-sans font-black text-2xl text-white uppercase mb-8">
                Contactează-ne
              </h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Phone size={24} className="text-construction-yellow" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400">Telefon</p>
                    <p className="text-white font-bold text-lg">0740 383 511</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin size={24} className="text-construction-yellow" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400">Locație</p>
                    <p className="text-white font-medium">Depozit în București / Ilfov</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Clock size={24} className="text-construction-yellow" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400">Program</p>
                    <p className="text-white font-medium">Luni - Sâmbătă: 08:00 - 18:00</p>
                  </div>
                </div>
              </div>
              
              <a
                href="tel:0740383511"
                className="inline-flex items-center gap-3 bg-construction-yellow text-construction-dark px-8 py-4 font-bold text-xs md:text-sm uppercase tracking-widest hover:bg-white transition-all duration-300 mt-8 w-full justify-center"
              >
                Sună Acum
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
