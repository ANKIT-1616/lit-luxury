import React from 'react';
import { motion } from 'motion/react';
import { Phone, Navigation, ArrowRight } from 'lucide-react';

export default function CTASection() {
  const phoneNumber = '+91 82096 29269';
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=Life+Is+Tea+Shubham+Road+Panchsheel+Nagar+Ajmer`;

  return (
    <section className="py-20 sm:py-28 bg-forest-dark relative overflow-hidden">
      {/* Background Graphic elements */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 scale-105 pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1920&q=40')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/90 via-forest-dark/95 to-forest-dark pointer-events-none" />

      {/* Radiant Golden Glow Bulbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-gold-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Luxury Gold Border Frame */}
        <div className="border border-gold-accent/30 rounded-3xl p-8 sm:p-16 backdrop-blur-md glass-effect space-y-8 shadow-2xl relative">
          
          {/* Accent Ribbon or badge */}
          <div className="flex items-center justify-center space-x-2">
            <span className="w-8 h-[1px] bg-gold-accent/50" />
            <span className="font-sans text-[10px] sm:text-xs tracking-[0.3em] font-bold text-gold-accent uppercase">
              An Experience Worth Remembering
            </span>
            <span className="w-8 h-[1px] bg-gold-accent/50" />
          </div>

          {/* Headline */}
          <div className="space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif font-black text-4xl sm:text-6xl text-white tracking-tight"
            >
              Your Next Cup Awaits
            </motion.h2>
            
            {/* Description Text */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-sans text-base sm:text-xl text-beige-warm/85 max-w-2xl mx-auto leading-relaxed font-light"
            >
              Step in, slow down, and enjoy the simple pleasure of great tea and great company.
            </motion.p>
          </div>

          <div className="h-[1px] w-1/4 bg-gold-accent/20 mx-auto" />

          {/* Core Action buttons Panel */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto pt-4"
          >
            {/* Directions Button */}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:flex-1 py-4.5 bg-gold-accent hover:bg-white text-forest font-bold rounded-2xl flex items-center justify-center space-x-2.5 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-gold-accent/20 text-sm tracking-wider uppercase"
            >
              <Navigation className="h-4.5 w-4.5 shrink-0" />
              <span>Get Directions</span>
            </a>

            {/* Call Now Button with native phone triggers */}
            <a
              href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
              className="w-full sm:flex-1 py-4.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 flex items-center justify-center space-x-2.5 backdrop-blur-xs transition-all duration-300 transform hover:-translate-y-0.5 text-sm tracking-wider uppercase"
            >
              <Phone className="h-4.5 w-4.5 text-gold-accent shrink-0" />
              <span>Call Now</span>
            </a>
          </motion.div>

          {/* Ambient quote details */}
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-sans text-[9px] uppercase tracking-[0.2em] text-white/30 font-semibold select-none pointer-events-none">
            Freshly Simmering • Shubham Road, Ajmer
          </span>

        </div>

      </div>
    </section>
  );
}
