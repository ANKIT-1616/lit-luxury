import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star, MessageSquare } from 'lucide-react';
import { REVIEWS } from '../data';

export default function ReviewsSection() {
  const getReviewStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} className="h-4 w-4 text-amber-500 fill-amber-500 shrink-0" />
        );
      } else if (i === fullStars && hasHalf) {
        stars.push(
          <div key={i} className="relative text-amber-500 shrink-0">
            <Star className="h-4 w-4 text-emerald-100" />
            <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
              <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
            </div>
          </div>
        );
      } else {
        stars.push(
          <Star key={i} className="h-4 w-4 text-emerald-100 shrink-0" />
        );
      }
    }
    return stars;
  };

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-beige-light text-beige-warm relative overflow-hidden"
    >
      {/* Decorative Blur Background Bulbs */}
      <div className="absolute right-12 bottom-12 w-[350px] h-[350px] bg-gold-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Columns Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Overall Dashboard Block (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className="w-10 h-[1.5px] bg-gold-accent" />
                <span className="font-sans text-xs tracking-[0.3em] text-gold-accent font-bold uppercase">
                  Google Feedback
                </span>
              </div>
              <h2 className="font-serif font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
                Guest <span className="text-gold-accent">Stories</span>
              </h2>
              <p className="font-sans text-sm sm:text-base text-beige-warm/85 leading-relaxed font-light">
                Nothing makes us happier than reading notes from our regular guests and traveling sweet-tooths who discover us on Google.
              </p>
            </div>

            {/* Scorecard Widget Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-forest-light p-7 rounded-3xl border border-gold-accent/20 shadow-xl shadow-black/20 space-y-5"
            >
              <div className="flex items-center space-x-5">
                <div className="bg-gold-accent px-4.5 py-4 rounded-2.5xl text-forest-dark text-center shadow-lg shadow-gold-accent/15">
                  <span className="block font-serif text-3xl sm:text-4xl font-extrabold leading-none">
                    4.3
                  </span>
                  <span className="block text-[9px] uppercase tracking-wider font-bold text-forest-dark mt-1">
                    Google Score
                  </span>
                </div>
                <div>
                  <div className="flex space-x-1 mb-1">
                    {getReviewStars(4.3)}
                  </div>
                  <span className="font-sans text-xs text-beige-warm/75 leading-relaxed">
                    Based on trusted public reviews and community guides in India.
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.04] flex items-center justify-between text-xs font-semibold text-white">
                <div className="flex items-center space-x-1.5">
                  <MessageSquare className="h-4 w-4 text-gold-accent" />
                  <span>100% Genuine Reviews</span>
                </div>
                <a
                  href="https://g.page/r/lifeisteaa/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-accent hover:underline flex items-center space-x-1"
                >
                  <span>Leave Review</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Individual Reviews Column (8 cols) */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {REVIEWS.map((rev, idx) => {
                // If it is index 0 or wide layout, spans full width, else normal card
                const isWide = idx === 0;
                return (
                  <motion.div
                    key={rev.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
                    className={`bg-forest-light p-6 sm:p-8 rounded-3xl border border-gold-accent/15 shadow-md hover:shadow-2xl transition-all duration-300 relative group flex flex-col justify-between ${
                      isWide ? 'md:col-span-2' : ''
                    }`}
                  >
                    {/* Quotation Watermark Graphic */}
                    <Quote className="absolute right-6 top-6 h-12 w-12 text-white/[0.02] group-hover:text-white/[0.04] transition-colors duration-300" />
                    
                    <div className="space-y-4">
                      {/* Rating stars */}
                      <div className="flex space-x-1">
                        {getReviewStars(rev.rating)}
                      </div>

                      {/* Review text */}
                      <p className="font-sans text-sm sm:text-base text-beige-warm/85 leading-relaxed font-light italic">
                        &ldquo;{rev.text}&rdquo;
                      </p>
                    </div>

                    {/* Author Details Card Base footer */}
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/[0.04]">
                      <div className="flex items-center space-x-3">
                        {/* Fake avatar generated using unique seeds */}
                        <div className="h-10 w-10 rounded-full bg-gold-accent flex items-center justify-center font-serif font-black text-forest-dark text-sm overflow-hidden text-center">
                          {rev.author.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-sans font-bold text-sm text-white">
                            {rev.author}
                          </h4>
                          {rev.role && (
                            <span className="block text-[10px] uppercase font-semibold text-gold-accent tracking-widest">
                              {rev.role}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Review Date tag */}
                      <span className="font-sans text-[10px] text-white/40 uppercase tracking-widest leading-none">
                        {rev.date}
                      </span>
                    </div>

                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
