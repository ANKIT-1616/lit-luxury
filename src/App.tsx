/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Sparkles, Navigation, Phone, Heart } from 'lucide-react';

// Import Modular Components
import Navbar from './components/Navbar';
import ZenControls from './components/ZenControls';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SignatureMenu from './components/SignatureMenu';
import ExperienceSection from './components/ExperienceSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import LocationSection from './components/LocationSection';
import InstagramSection from './components/InstagramSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Fade out preloader after 1.6 seconds to emulate luxury restaurant entries
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen text-forest bg-beige-light selection:bg-gold-accent selection:text-forest overflow-x-hidden antialiased">
      <AnimatePresence mode="wait">
        {isLoading ? (
          /* PREMIUM COZY INTRO SPINNER SPLASH */
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-forest-dark cursor-wait"
          >
            {/* Ambient light glow inside preloader */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,233,215,0.06)_0%,rgba(13,36,28,1)_80%)]" />
            
            <div className="relative text-center space-y-6">
              {/* Steaming mug animation container */}
              <div className="relative flex justify-center mb-6">
                {/* Micro steam waves rising */}
                <motion.div
                  animate={{ y: [-10, -35], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute bottom-16 w-1 h-8 bg-gold-accent/40 rounded-full blur-xs"
                />
                <motion.div
                  animate={{ y: [-15, -45], opacity: [0, 0.8, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
                  className="absolute bottom-16 ml-3 w-1 h-10 bg-gold-accent/30 rounded-full blur-xs"
                />

                {/* Main animated golden ring */}
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, type: 'spring' }}
                  className="relative p-5.5 bg-forest-light border border-gold-accent/30 rounded-full flex items-center justify-center shadow-2xl shadow-gold-accent/10 z-10"
                >
                  <Coffee className="h-10 w-10 text-gold-accent animate-pulse" />
                </motion.div>
                
                {/* Border pulse rings */}
                <div className="absolute inset-0 border border-gold-accent/15 rounded-full scale-125 animate-ping opacity-20 pointer-events-none" />
              </div>

              {/* Fading brand text */}
              <div className="space-y-1.5 relative z-10">
                <motion.h1
                  initial={{ y: 15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="font-serif font-black text-2xl sm:text-3.5xl tracking-[0.2em] text-white"
                >
                  LIFE IS TEA
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-gold-accent"
                >
                  Ajmer, Rajasthan
                </motion.p>
              </div>

              {/* Light sparkles layout details */}
              <div className="absolute -top-12 -right-12 text-gold-accent/20 animate-bounce">
                <Sparkles className="h-6 w-6" />
              </div>
            </div>
          </motion.div>
        ) : (
          /* CINEMATIC APP LANDING ROOT */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Global Navbar */}
            <Navbar />

            {/* Zen Soothing Controls */}
            <ZenControls />

            {/* Main Sections Body */}
            <main id="main-content">
              
              {/* Hero entry */}
              <HeroSection
                onExploreMenu={() => handleScrollToSection('menu')}
                onVisitUs={() => handleScrollToSection('visit')}
              />

              {/* About section narrative and stats bento */}
              <AboutSection />

              {/* Interactive filtered signature menu */}
              <SignatureMenu />

              {/* LIT core values and philosophies */}
              <ExperienceSection />

              {/* Beautiful masonry image gallery with lightboxing */}
              <GallerySection />

              {/* Elegant social Instagram showcase */}
              <InstagramSection />

              {/* Real testimonials and rating statistics */}
              <ReviewsSection />

              {/* Location parameters and active Map module */}
              <LocationSection />

              {/* Bottom highly emphasized CTA banner */}
              <CTASection />

            </main>

            {/* Custom high-end copyright footer */}
            <Footer />

            {/* Float Menu Toggle Option for Instant Quick Actions (Phone & Map) */}
            <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 pointer-events-auto">
              <a
                href="tel:+918209629269"
                className="p-3.5 bg-forest hover:bg-gold-accent text-white hover:text-forest rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center border border-white/10 shadow-black/20"
                title="Call Cafe Now"
              >
                <Phone className="h-5 w-5" />
              </a>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Life+Is+Tea+Shubham+Road+Panchsheel+Nagar+Ajmer"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-gold-accent hover:bg-forest text-forest hover:text-white rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center border border-gold-accent/40 shadow-slate-900/40"
                title="Get Directions on Map"
              >
                <Navigation className="h-5 w-5" />
              </a>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
