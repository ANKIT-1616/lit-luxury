import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, ChevronLeft, ChevronRight, Hash } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'interior' | 'beverage' | 'snacks' | 'atmosphere'>('all');
  const [selectedItemIdx, setSelectedItemIdx] = useState<number | null>(null);

  const filters = [
    { id: 'all', label: 'All Photos' },
    { id: 'beverage', label: 'Signature Brews' },
    { id: 'interior', label: 'Cozy Interiors' },
    { id: 'snacks', label: 'Delicious Snacks' },
    { id: 'atmosphere', label: 'Vibrant Vibes' }
  ];

  // Filter items based on active click
  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  // Lightbox handlers
  const openLightbox = (item: GalleryItem) => {
    const originalIdx = GALLERY_ITEMS.findIndex((x) => x.id === item.id);
    if (originalIdx !== -1) {
      setSelectedItemIdx(originalIdx);
    }
  };

  const closeLightbox = () => {
    setSelectedItemIdx(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedItemIdx !== null) {
      setSelectedItemIdx((selectedItemIdx + 1) % GALLERY_ITEMS.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedItemIdx !== null) {
      setSelectedItemIdx(
        (selectedItemIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
      );
    }
  };

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-beige-light relative text-beige-warm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2.5 mb-3">
            <span className="w-10 h-[1.5px] bg-gold-accent" />
            <span className="font-sans text-xs tracking-[0.25em] text-gold-accent font-bold uppercase">
              Visual Immersive Journey
            </span>
            <span className="w-10 h-[1.5px] bg-gold-accent" />
          </div>
          
          <h2 className="font-serif font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Vibe At Life Is <span className="text-gold-accent">Tea</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-beige-warm/85 mt-4 leading-relaxed font-normal">
            Take a sneak peek into our cozy seating corners, savory snack selections, and of course, our beautiful bubbling teas.
          </p>
        </div>

        {/* Filters Panel Row */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id as any)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 border ${
                  isActive
                    ? 'bg-gold-accent text-forest-dark border-gold-accent shadow-md shadow-gold-accent/15 scale-105'
                    : 'bg-forest-light text-beige-warm border-white/5 hover:border-gold-accent hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Masonry Layout Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-1 rounded-3xl"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative group rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-gold-accent/5 aspect-square bg-forest-dark cursor-pointer overflow-hidden border border-white/[0.08]"
                onClick={() => openLightbox(item)}
              >
                {/* Image */}
                <img
                  src={item.url}
                  alt={item.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />

                {/* Dark Mask overlay on hover, showing details */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5 z-10">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75 space-y-2">
                    <div className="flex items-center space-x-1.5">
                      <Hash className="h-3 w-3 text-gold-accent" />
                      <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-gold-accent">
                        {item.category}
                      </span>
                    </div>
                    <p className="font-serif font-bold text-sm text-white line-clamp-2 leading-relaxed">
                      {item.caption}
                    </p>
                    <div className="flex items-center space-x-1.5 text-xs text-beige-warm/80 font-medium pt-1 border-t border-white/10 w-fit">
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>Zoom In View</span>
                    </div>
                  </div>
                </div>

                {/* Corner Quick Tag indicator */}
                <div className="absolute top-4 right-4 z-10 bg-forest-dark/80 backdrop-blur-md border border-gold-accent/15 text-gold-accent font-mono text-[9px] px-2.5 py-1 rounded-full uppercase tracking-widest pointer-events-none opacity-100 group-hover:opacity-0 transition-opacity">
                  {item.category}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Trigger Overlay Modal */}
        <AnimatePresence>
          {selectedItemIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-forest-dark/98 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4 sm:p-8 cursor-zoom-out"
            >
              {/* Close Button top-right corner */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-3 bg-white/10 text-white rounded-full hover:bg-white hover:text-forest-dark transition-colors shadow-lg z-50 cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>

              <div className="relative max-w-5xl w-full h-full flex flex-col justify-center items-center">
                {/* Left/Right controls (Do not trigger close onClick) */}
                <button
                  onClick={prevImage}
                  className="absolute left-2 sm:-left-16 p-3 bg-white/5 hover:bg-white/25 border border-white/10 text-white rounded-full transition-colors z-50 cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-2 sm:-right-16 p-3 bg-white/5 hover:bg-white/25 border border-white/10 text-white rounded-full transition-colors z-50 cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                {/* Featured Lightbox Image Wrapper */}
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.95 }}
                  transition={{ type: 'spring', damping: 25 }}
                  className="bg-forest max-h-[70vh] sm:max-h-[75vh] max-w-full rounded-2xl overflow-hidden border border-gold-accent/30 shadow-2xl relative"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={GALLERY_ITEMS[selectedItemIdx].url}
                    alt={GALLERY_ITEMS[selectedItemIdx].caption}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] sm:max-h-[75vh] w-auto max-w-full object-contain mx-auto"
                  />
                </motion.div>

                {/* Description Bottom Bar */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-6 bg-forest-light/60 border border-gold-accent/20 px-6 py-4.5 rounded-2xl text-center max-w-xl z-10 backdrop-blur-md cursor-default"
                >
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold-accent font-bold">
                    Gallery Category — {GALLERY_ITEMS[selectedItemIdx].category}
                  </span>
                  <p className="font-serif italic text-base sm:text-lg text-white mt-1 font-normal leading-relaxed">
                    &ldquo;{GALLERY_ITEMS[selectedItemIdx].caption}&rdquo;
                  </p>
                </motion.div>
                
                {/* Progress dot indicator */}
                <div className="mt-4 flex space-x-1.5">
                  {GALLERY_ITEMS.map((_, dotIdx) => (
                    <div
                      key={dotIdx}
                      className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                        dotIdx === selectedItemIdx ? 'bg-gold-accent scale-125' : 'bg-white/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
