import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Navigation, ExternalLink } from 'lucide-react';

export default function LocationSection() {
  const addressString = 'Shubham Road, Hanal Nagar, Panchsheel Nagar, Ajmer, Rajasthan';
  const phoneNumber = '+91 82096 29269';
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=Life+Is+Tea+Shubham+Road+Panchsheel+Nagar+Ajmer`;

  return (
    <section
      id="visit"
      className="py-20 sm:py-28 bg-beige-light relative text-beige-warm overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-2 animate-pulse mb-3">
            <span className="h-1.5 w-1.5 bg-gold-accent rounded-full" />
            <span className="font-sans text-xs tracking-[0.25em] text-gold-accent font-bold uppercase">
              Location & Details
            </span>
            <span className="h-1.5 w-1.5 bg-gold-accent rounded-full" />
          </div>
          <h2 className="font-serif font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Visit <span className="text-gold-accent">Us</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-beige-warm/85 mt-4 leading-relaxed font-normal">
            Take a pause in your day. We are ready to serve you the freshest brew. Find our address, hours, and direction details below.
          </p>
        </div>

        {/* Master Row Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Block: Cafe Location Cards Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              {/* Card 1: Precise physical address */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-forest-light p-6 rounded-3xl border border-gold-accent/15 flex space-x-4 shadow-md items-start hover:border-gold-accent transition-colors duration-200"
              >
                <div className="p-3 bg-white/[0.04] rounded-full border border-gold-accent/20 text-gold-accent shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-lg text-white">Our Address</h3>
                  <p className="font-sans text-sm text-beige-warm/80 leading-relaxed font-normal">
                    Shubham Road, Hanal Nagar, <br />
                    Panchsheel Nagar, <br />
                    Ajmer, Rajasthan
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Phone info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-forest-light p-6 rounded-3xl border border-gold-accent/15 flex space-x-4 shadow-md items-start hover:border-gold-accent transition-colors duration-200"
              >
                <div className="p-3 bg-white/[0.04] rounded-full border border-gold-accent/20 text-gold-accent shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-lg text-white">Phone / Reservations</h3>
                  <p className="font-sans text-sm text-beige-warm/80 leading-relaxed font-normal">
                    We&rsquo;re just a call or message away.
                  </p>
                  <a
                    href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                    className="block font-sans text-base font-bold text-gold-accent hover:underline pt-1"
                  >
                    {phoneNumber}
                  </a>
                </div>
              </motion.div>

              {/* Card 3: Precise timings */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-forest-light p-6 rounded-3xl border border-gold-accent/15 flex space-x-4 shadow-md items-start hover:border-gold-accent transition-colors duration-200"
              >
                <div className="p-3 bg-white/[0.04] rounded-full border border-gold-accent/20 text-gold-accent shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-lg text-white">Opening Hours</h3>
                  <p className="font-sans text-sm text-beige-warm/80 leading-relaxed font-normal">
                    Open Daily: <strong className="text-gold-accent font-semibold">9:00 AM – 11:00 PM</strong> <br />
                    Open on Sundays and all gazetted holidays.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Quick action triggers */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              {/* Call Now with tel protocol */}
              <a
                href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                className="flex-1 py-4 bg-forest-light text-white hover:bg-gold-accent hover:text-forest-dark text-center font-bold font-sans rounded-2xl flex items-center justify-center space-x-2 shadow-lg shadow-black/20 hover:-translate-y-0.5 transition-all duration-300 transform border border-white/[0.04]"
              >
                <Phone className="h-4.5 w-4.5" />
                <span>Call Now</span>
              </a>

              {/* Directions Anchor */}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-4 bg-gold-accent text-forest-dark hover:bg-white hover:text-forest-dark text-center font-bold font-sans rounded-2xl flex items-center justify-center space-x-2 shadow-lg shadow-gold-accent/15 hover:-translate-y-0.5 transition-all duration-300 transform border border-gold-accent"
              >
                <Navigation className="h-4.5 w-4.5" />
                <span>Get Directions</span>
                <ExternalLink className="h-3 w-3 inline" />
              </a>
            </motion.div>
          </div>

          {/* Right Block: Map Iframe Embed panel (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden shadow-2xl relative border-4 border-gold-accent/25 min-h-[350px] lg:min-h-full flex hover:shadow-gold-accent/5 transition-all duration-300"
          >
            {/* Standard embedded map matching Shubham Rd, Panchsheel Nagar, Ajmer, Rajasthan */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.2188443907577!2d74.6293392!3d26.4809831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396be7df039fe6ef%3A0xe6bf4b62e49c7bc2!2sPanchsheel%20Nagar%2C%20Ajmer%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              title="Life Is Tea Location Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            />
          </motion.div>
          
        </div>

      </div>
    </section>
  );
}
