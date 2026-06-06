import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Coffee, Navigation } from 'lucide-react';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onVisitUs: () => void;
}

export default function HeroSection({ onExploreMenu, onVisitUs }: HeroSectionProps) {
  // Floating steam animation parameters
  const steamArray = Array.from({ length: 6 });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-forest-dark"
    >
      {/* Background Image with Parallax & Darkening Radial Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-105 opacity-40 bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1920&q=85')`,
        }}
      />
      
      {/* Absolute Overlays for High-End Cinematic Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/70 via-forest-dark/85 to-forest-dark z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(24,58,45,0.45)_0%,rgba(13,36,28,0.98)_90%)] z-0" />

      {/* Floating Ambient Light Spots */}
      <div className="absolute top-1/4 left-1/4 w-[280px] h-[280px] sm:w-[450px] sm:h-[450px] bg-gold-accent/15 rounded-full blur-[90px] mix-blend-screen animate-pulse pointer-events-none duration-[8000ms]" />
      <div className="absolute bottom-1/4 right-1/4 w-[280px] h-[280px] sm:w-[450px] sm:h-[450px] bg-forest/25 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />

      {/* Grid Pattern overlay for vintage luxury feel */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(245,233,215,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(245,233,215,0.1)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Floating Steam Animation Effects */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200px] h-[350px] flex justify-between pointer-events-none z-10 opacity-70">
        {steamArray.map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: 250, x: 0, opacity: 0, scale: 0.8 }}
            animate={{
              y: -150,
              x: Math.sin(i) * 50 + (Math.random() - 0.5) * 30,
              opacity: [0, 0.45, 0.6, 0.25, 0],
              scale: [0.8, 1.3, 1.8, 2.3, 3]
            }}
            transition={{
              duration: 8 + i * 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 1.8
            }}
            className="w-4 h-4 bg-beige-warm/15 rounded-full filter blur-xl"
          />
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-12">
        
        {/* Editorial Subtitle Capsule */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-effect border border-gold-accent/20 mb-6 sm:mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold-accent animate-ping" />
          <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-gold-accent font-semibold">
            EST. 2024 • Ajmer’s Premium Brew Experience
          </span>
        </motion.div>

        {/* Premium Cinematic Typography Header */}
        <div className="mb-6 sm:mb-8">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.06em] text-white select-none relative"
          >
            LIFE IS TEA
            {/* Elegant shadow text glow behind heading */}
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-gold-accent/[0.04] text-7xl sm:text-9xl md:text-[11rem] select-none pointer-events-none font-serif w-full z-[-1] leading-none">
              L.I.T.
            </span>
          </motion.h1>
          
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="h-[1.5px] w-36 sm:w-56 bg-gradient-to-r from-transparent via-gold-accent to-transparent mx-auto mt-4 sm:mt-5"
          />
        </div>

        {/* Catchy Subtitle */}
        <motion.h2
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
          className="font-serif italic text-xl sm:text-2xl md:text-3xl text-beige-warm/95 tracking-wide mb-5 font-normal max-w-2xl mx-auto"
        >
          &ldquo;Where Every Cup Tells A Story&rdquo;
        </motion.h2>

        {/* Brand Core Description inside Glassmorphic Box */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.8, ease: 'easeOut' }}
          className="max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <div className="glass-effect rounded-2xl p-4 sm:p-6 border border-white/[0.04] shadow-2xl">
            <p className="font-sans text-sm sm:text-base md:text-lg text-white/80 leading-relaxed tracking-wide font-normal">
              Discover handcrafted loose-leaf teas, authentic Indian spiced chais, refreshing icy beverages, and mouth-watering bites inside Ajmer&rsquo;s most inviting café space.
            </p>
          </div>
        </motion.div>

        {/* Buttons Control Panel */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 1, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          {/* Explore Menu: Accent Copper Button */}
          <button
            onClick={onExploreMenu}
            className="w-full sm:w-auto px-8 py-4 bg-gold-accent hover:bg-white text-forest-dark font-bold rounded-full transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-gold-accent/20 flex items-center justify-center space-x-2.5 text-base"
          >
            <Coffee className="h-5 w-5" />
            <span>Explore Menu</span>
            <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
          </button>

          {/* Visit Us: Glassmorphic White Button */}
          <button
            onClick={onVisitUs}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full border border-white/25 transition-all duration-300 transform hover:-translate-y-1 backdrop-blur-sm flex items-center justify-center space-x-2 text-base"
          >
            <Navigation className="h-5 w-5 text-gold-accent" />
            <span>Visit Us</span>
          </button>
        </motion.div>

      </div>

      {/* Elegant scroll anchor indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer pointer-events-none hidden sm:flex"
      >
        <span className="font-sans text-[10px] tracking-[0.25em] text-beige-warm/60 uppercase mb-2">
          Scroll to immerse
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-beige-warm/30 p-1 flex justify-center"
        >
          <div className="w-1.5 h-1.5 bg-gold-accent rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
