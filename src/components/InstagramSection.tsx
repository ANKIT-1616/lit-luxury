import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Heart, MessageCircle } from 'lucide-react';

export default function InstagramSection() {
  const instaPosts = [
    {
      id: 'ip1',
      url: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80',
      likes: '342',
      comments: '18',
    },
    {
      id: 'ip2',
      url: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80',
      likes: '198',
      comments: '12',
    },
    {
      id: 'ip3',
      url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80',
      likes: '450',
      comments: '28',
    },
    {
      id: 'ip4',
      url: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=600&q=80',
      likes: '512',
      comments: '40',
    },
    {
      id: 'ip5',
      url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
      likes: '286',
      comments: '15',
    },
    {
      id: 'ip6',
      url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=600&q=80',
      likes: '389',
      comments: '22',
    }
  ];

  return (
    <section className="py-20 bg-beige-light text-forest-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block with Handle and Follow button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12 sm:mb-16 border-b border-forest/15 pb-8">
          <div className="text-center sm:text-left space-y-2">
            <span className="font-sans text-xs tracking-[0.25em] text-gold-accent font-bold uppercase block">
              Share Your Moments
            </span>
            <div className="flex items-center justify-center sm:justify-start space-x-3.5">
              <Instagram className="h-7 w-7 text-forest shrink-0" />
              <h2 className="font-serif font-extrabold text-3xl sm:text-4xl text-forest tracking-tight">
                @lifeisteaa
              </h2>
            </div>
          </div>

          <a
            href="https://instagram.com/lifeisteaa"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 bg-forest text-white hover:bg-gold-accent hover:text-forest font-bold rounded-full shadow-lg shadow-forest/10 hover:-translate-y-0.5 transition-all duration-300 flex items-center space-x-2 w-full sm:w-auto justify-center"
          >
            <Instagram className="h-4.5 w-4.5" />
            <span>Follow Our Journey</span>
          </a>
        </div>

        {/* Instagram Grid showcasing curated visuals */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instaPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              className="relative aspect-square rounded-2xl overflow-hidden group shadow-md cursor-pointer border border-white"
            >
              <img
                src={post.url}
                alt="Instagram social preview at Life Is Tea"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
              />

              {/* Likes and Comment Interaction Overlay on hover */}
              <div className="absolute inset-0 bg-forest-dark/85 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 text-white z-10">
                <div className="flex items-center space-x-1">
                  <Heart className="h-4.5 w-4.5 text-rose-500 fill-rose-500" />
                  <span className="font-sans font-bold text-sm tracking-wide">{post.likes}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MessageCircle className="h-4.5 w-4.5 text-sky-400 fill-sky-400" />
                  <span className="font-sans font-bold text-sm tracking-wide">{post.comments}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
