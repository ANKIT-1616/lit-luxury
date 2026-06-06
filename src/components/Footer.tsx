import React from 'react';
import { Coffee, MapPin, Phone, Clock, Instagram, Facebook, MessageSquare, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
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
    <footer className="bg-forest-dark border-t border-gold-accent/25 text-white pt-16 pb-8 relative z-10 overflow-hidden">
      
      {/* Decorative Golden Ambient Light */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold-accent/[0.02] rounded-full blur-[100px] pointer-events-none translate-y-36 translate-x-36" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/10 pb-12">
          
          {/* Brand Col (4 cols) */}
          <div className="md:col-span-4 space-y-6">
            <a
              href="#home"
              onClick={(e) => handleScrollTo(e, 'home')}
              className="inline-flex items-center space-x-2.5 group"
            >
              <div className="p-2 bg-gold-accent/15 rounded-xl border border-gold-accent/30 flex items-center justify-center transition-all duration-300 group-hover:bg-gold-accent/35">
                <Coffee className="h-5 w-5 text-gold-accent" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-black text-2xl tracking-wider text-white">
                  LIFE IS TEA
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold-accent">
                  Ajmer, Rajasthan
                </span>
              </div>
            </a>

            <p className="font-sans text-sm text-beige-warm/75 font-light leading-relaxed">
              We rescue chai from the rush of everyday life, creating a warm destination where rich conversations spark and relationships strengthen over handcrafted cups.
            </p>

            {/* Social Icons row */}
             <div className="flex space-x-3 pt-2">
              <a
                href="https://instagram.com/lifeisteaa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 border border-white/10 text-beige-warm hover:text-forest-dark hover:bg-gold-accent hover:border-gold-accent rounded-full transition-all duration-200"
                aria-label="Instagram handle link"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 border border-white/10 text-beige-warm hover:text-forest-dark hover:bg-gold-accent hover:border-gold-accent rounded-full transition-all duration-200"
                aria-label="Facebook link"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://g.page/r/lifeisteaa/review"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 border border-white/10 text-beige-warm hover:text-forest-dark hover:bg-gold-accent hover:border-gold-accent rounded-full transition-all duration-200"
                aria-label="Google Local community review link"
              >
                <MessageSquare className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Navigation Links Col (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-gold-accent font-bold">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: 'Home', href: 'home' },
                { name: 'About Brand', href: 'about' },
                { name: 'Signature Menu', href: 'menu' },
                { name: 'The Experience', href: 'experience' },
                { name: 'Photo Gallery', href: 'gallery' },
                { name: 'Guest Stories', href: 'reviews' },
                { name: 'Find Us', href: 'visit' }
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={`#${link.href}`}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="font-sans text-sm text-beige-warm/80 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Col (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-gold-accent font-bold">
              Contact Details
            </h4>
            <ul className="space-y-4.5">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-gold-accent shrink-0 mt-0.5" />
                <span className="font-sans text-sm text-beige-warm/85 leading-relaxed">
                  Shubham Road, Hanal Nagar, <br />
                  Panchsheel Nagar, <br />
                  Ajmer, Rajasthan
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gold-accent shrink-0" />
                <a
                  href="tel:+918209629269"
                  className="font-sans text-sm text-beige-warm/85 hover:text-white hover:underline font-bold"
                >
                  +91 82096 29269
                </a>
              </li>
            </ul>
          </div>

          {/* Timings Schedule Col (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-gold-accent font-bold">
              Opening Schedules
            </h4>
            <ul className="space-y-3.5">
              <li className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-gold-accent shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-sans text-sm text-beige-warm/85">
                    Open Daily — 7 Days
                  </span>
                  <span className="block font-serif font-bold text-base text-gold-accent">
                    9:00 AM – 11:00 PM
                  </span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Tagline & Copyright Footer bar */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Tagline requested under Guidelines */}
          <div className="text-center md:text-left space-y-1">
            <p className="font-serif italic text-base sm:text-lg text-beige-warm tracking-wide font-normal">
              &ldquo;Life Is Tea — More Than Tea, It&rsquo;s An Experience.&rdquo;
            </p>
            <span className="block text-[10px] sm:text-xs text-white/40 tracking-widest font-sans uppercase">
              Shubham Rd • Panchsheel Nagar • Ajmer, Rajasthan
            </span>
          </div>

          {/* Copyright node */}
          <div className="text-center md:text-right space-y-1 text-[10px] sm:text-xs font-sans text-beige-warm/40 font-normal">
            <p>© {currentYear} Life Is Tea Café. All Rights Reserved.</p>
            <p className="flex items-center justify-center md:justify-end space-x-1">
              <span>Made with premium care & passion</span>
              <Heart className="h-3 w-3 text-gold-accent fill-gold-accent shrink-0" />
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
