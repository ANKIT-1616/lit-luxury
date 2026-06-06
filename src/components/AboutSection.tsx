import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare, Clock, Coffee, ThumbsUp } from 'lucide-react';
import { STATS } from '../data';

// Helper to link Lucide Icons dynamically
const iconMap: { [key: string]: React.ComponentType<any> } = {
  Star: Star,
  MessageSquare: MessageSquare,
  Clock: Clock,
  Coffee: Coffee
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-forest-dark relative overflow-hidden text-beige-warm"
    >
      {/* Decorative Gold Leaf Background */}
      <div className="absolute right-0 top-0 w-96 h-96 opacity-10 pointer-events-none -translate-y-12 translate-x-12 bg-contain bg-right bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=500&q=50')`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Narrative Details */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-3">
                <span className="w-10 h-[1.5px] bg-gold-accent" />
                <span className="font-sans text-xs tracking-[0.3em] text-gold-accent font-bold uppercase">
                  Our Story
                </span>
              </div>
              
              <h2 className="font-serif font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight">
                A Place To <span className="text-gold-accent">Pause</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ y: 25, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="space-y-6"
            >
              <p className="font-sans text-base sm:text-lg text-beige-warm/85 leading-relaxed font-light">
                Life Is Tea is a cozy destination where conversations flow, friendships grow, and every single cup is crafted with deliberate care. Nestled in the heart of Ajmer, we believe in rescuing tea from the rush of everyday life.
              </p>
              
              <p className="font-sans text-sm sm:text-base text-beige-warm/75 leading-relaxed font-normal border-l-2 border-gold-accentpl-4 py-1">
                From our royal slow-brewed chais simmered with crushed cardomom pods and ginger, to icy custom mojitos and quick delicious café bites, we weave comfort into every creation.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center space-x-2 bg-white/[0.04] px-4 py-2.5 rounded-full border border-gold-accent/20">
                  <ThumbsUp className="h-4 w-4 text-gold-accent" />
                  <span className="text-xs font-semibold tracking-wider font-sans text-gold-accent">Authentic Spices</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/[0.04] px-4 py-2.5 rounded-full border border-gold-accent/20">
                  <Coffee className="h-4 w-4 text-gold-accent" />
                  <span className="text-xs font-semibold tracking-wider font-sans text-gold-accent">Chic Atmosphere</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Elegant Image Grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 relative">
              {/* Highlight main image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="col-span-8 rounded-3xl overflow-hidden shadow-2xl shadow-black/40 border-4 border-gold-accent/30 relative group"
              >
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80"
                  alt="Life Is Tea Cozy Living Counter"
                  referrerPolicy="no-referrer"
                  className="w-full h-72 sm:h-96 object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>

              {/* Overlapping secondary image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 20 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="col-span-6 absolute -bottom-10 right-0 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border-4 border-gold-accent/30 lg:block hidden z-20 group"
              >
                <img
                  src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=600&q=80"
                  alt="Friends laughing around rustic table at Life Is Tea"
                  referrerPolicy="no-referrer"
                  className="w-full h-44 object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>

              {/* Small artistic detail block */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: -25 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -top-6 -left-6 z-0 bg-gold-accent p-6 rounded-3xl shadow-xl w-32 text-center border-l-4 border-white/20 shadow-gold-accent/15 hidden sm:block"
              >
                <span className="block font-serif text-3xl font-extrabold text-forest-dark">4.3★</span>
                <span className="block font-sans text-[10px] uppercase font-bold tracking-widest text-forest-dark mt-1">Google OK</span>
              </motion.div>
            </div>
          </div>

        </div>

        {/* STATISTICS CARDS GRID Section */}
        <div className="mt-24 sm:mt-32">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-xl mx-auto mb-12"
          >
            <span className="font-sans text-[11px] font-bold tracking-[0.25em] text-gold-accent uppercase block mb-2">
              L.I.T. BY THE NUMBERS
            </span>
            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white">
              Crafted To Fit Your Daily Rituals
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, idx) => {
              const IconComp = iconMap[stat.iconName] || Coffee;
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="bg-forest-light p-6 sm:p-8 rounded-3xl border border-gold-accent/20 hover:border-gold-accent hover:shadow-2xl hover:shadow-gold-accent/5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="font-serif font-black text-3xl sm:text-4xl text-gold-accent tracking-tight">
                      {stat.value}
                    </span>
                    <div className="p-2.5 bg-white/[0.04] border border-gold-accent/25 rounded-xl flex items-center justify-center">
                      <IconComp className="h-5 w-5 text-gold-accent" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-white uppercase tracking-widest mb-1.5 border-b border-white/10 pb-1.5">
                      {stat.label}
                    </h4>
                    <p className="font-sans text-xs text-beige-warm/75 leading-relaxed">
                      {stat.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
