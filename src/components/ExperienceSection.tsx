import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Leaf, Camera, Users, Zap, Heart } from 'lucide-react';
import { EXPERIENCE_FEATURES } from '../data';

const iconMap: { [key: string]: React.ComponentType<any> } = {
  Coffee: Coffee,
  Leaf: Leaf,
  Camera: Camera,
  Users: Users,
  Zap: Zap,
  Heart: Heart
};

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-forest relative overflow-hidden text-white"
    >
      {/* Absolute Decorative Circles & Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-accent/[0.03] rounded-full blur-[120px] pointer-events-none translate-x-24 -translate-y-24" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-forest-light/35 rounded-full blur-[100px] pointer-events-none -translate-x-24 translate-y-24" />
      
      {/* Decorative Diagonal Vintage Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[18vw] font-black text-white/[0.015] select-none pointer-events-none tracking-[0.1em] z-0">
        EXPERIENCE
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro Blocks */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center space-x-2.5 px-4.5 py-1.5 rounded-full bg-white/[0.08] border border-white/10 mb-4 shadow-xl shadow-black/5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-accent" />
            <span className="font-sans text-xs tracking-[0.25em] text-gold-accent uppercase font-semibold">
              The LIT Philosophy
            </span>
          </div>
          
          <h2 className="font-serif font-extrabold text-4xl sm:text-5xl text-beige-warm tracking-tight leading-tight">
            Why People Love Life Is Tea
          </h2>
          
          <div className="h-[1px] w-28 bg-gold-accent/40 mx-auto mt-4" />
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXPERIENCE_FEATURES.map((feat, idx) => {
            const IconComp = iconMap[feat.iconName] || Coffee;
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: 'easeOut' }}
                whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.2 } }}
                className="glass-effect-dark p-6 sm:p-8 rounded-3xl border border-white/5 hover:border-gold-accent/40 hover:bg-forest shadow-lg hover:shadow-2xl hover:shadow-black/20 transition-all duration-300 relative group"
              >
                {/* Accent copper badge behind icon */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="p-3 bg-white/[0.06] rounded-2xl border border-white/[0.08] group-hover:bg-gold-accent group-hover:border-gold-accent flex items-center justify-center transition-all duration-300 shadow-inner">
                    <IconComp className="h-6 w-6 text-gold-accent group-hover:text-forest transition-colors duration-300" />
                  </div>
                  
                  {/* Grid layout step index */}
                  <span className="font-mono text-xs text-white/30 font-semibold uppercase tracking-widest">
                    LIT - 0{idx + 1}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-beige-warm group-hover:text-white transition-colors duration-200">
                    {feat.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-beige-warm/75 group-hover:text-white/90 leading-relaxed font-light">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Embedded Experience Summary Slide */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 sm:mt-24 p-8 sm:p-12 rounded-3xl bg-forest-dark/70 border border-gold-accent/20 flex flex-col lg:flex-row items-center gap-8 shadow-2xl relative overflow-hidden"
        >
          {/* Ambient overlay */}
          <div className="absolute right-0 bottom-0 w-80 h-80 bg-gold-accent/5 rounded-full blur-3xl" />
          
          <div className="w-full lg:w-1/3 flex justify-center lg:justify-start">
            <div className="text-center lg:text-left">
              <span className="font-sans text-[11px] font-bold tracking-[0.2em] text-gold-accent uppercase">
                Premium Highlight
              </span>
              <h3 className="font-serif font-extrabold text-2xl sm:text-3xl text-beige-warm mt-1">
                Rajasthan&rsquo;s Finest Ingredients
              </h3>
            </div>
          </div>
          
          <div className="w-full lg:w-2/3">
            <p className="font-sans text-sm sm:text-base text-beige-warm/80 leading-relaxed font-light">
              We source our cardamom directly from clean spice plantations, and brew each serving slow-boiled on natural brass vessels to ensure the heat locking that honors vintage techniques. No artificial powders, no shortcuts. Just pure, clean, sensory immersion.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
