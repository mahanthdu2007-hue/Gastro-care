import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Images, Eye, ExternalLink } from 'lucide-react';
import { galleryItems } from '../data';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'exterior', label: 'Clinic Exterior' },
    { id: 'consultation', label: 'Consultation & Diagnostics' },
    { id: 'interior', label: 'Reception & Lobby' },
    { id: 'equipment', label: 'Medical Equipment' }
  ];

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="relative py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3"
          >
            <Images className="h-3.5 w-3.5" />
            <span>Facility Showcase</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"
          >
            DBG Gastro Care Digital Portfolio
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-3 max-w-xl mx-auto">
            Take a virtual tour of our state-of-the-art facilities, sterile scoping rooms, and warm client comfort areas.
          </p>
          <div className="h-1 w-12 bg-blue-600 dark:bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter categories tabs - Luxury Pill Design */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#0A192F] dark:bg-cyan-500 text-white dark:text-navy-950 shadow-lg'
                  : 'bg-white/40 dark:bg-slate-900/40 text-slate-650 dark:text-slate-400 border border-white/50 dark:border-slate-800/50 hover:border-slate-300 dark:hover:border-slate-700 backdrop-blur-sm shadow-sm'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-100 dark:bg-slate-800 border border-white/60 dark:border-slate-800 shadow-md"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Glass Hover Cover */}
                <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] text-cyan-300 uppercase tracking-widest font-mono font-bold">
                      {item.category}
                    </span>
                    <h4 className="text-white font-display font-semibold text-sm mt-1 sm:text-base leading-snug">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom micro notice */}
        <p className="text-center text-xs text-slate-400 mt-8 leading-none">
          🛡️ Standard operations and scoping areas subject to strict sanitization cycles.
        </p>

      </div>
    </section>
  );
};
