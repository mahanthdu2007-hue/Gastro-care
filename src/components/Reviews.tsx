import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquareCode, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { reviews, clinicInfo } from '../data';

export const Reviews: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto scroll testimonials every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 8500);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section id="reviews" className="relative py-20 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
      
      {/* Background soft color flares */}
      <div className="absolute top-1/4 left-1/10 h-80 w-80 glow-indigo rounded-full opacity-35 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/10 h-80 w-80 glow-cyan rounded-full opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Left-Right Split Grid Layout for a highly editorial feel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Trust Summary Info panel */}
          <div className="lg:col-span-5 text-left space-y-6">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-cyan-50/80 border border-cyan-100 text-cyan-700 dark:bg-cyan-950/40 dark:border-cyan-800/40 dark:text-cyan-400 text-[11px] font-bold uppercase tracking-wider">
              <MessageSquareCode className="h-3.5 w-3.5" />
              <span>Patient Testimonials</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A192F] dark:text-white leading-tight">
              Real Stories of Recovered Health
            </h2>

            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-md">
              Discover real, organic feedback inspired directly by the experiences of families and patients treated for gastrointestinal and appendicitis conditions near Kuvempu Nagara, Mysuru.
            </p>

            {/* Google trust card */}
            <div className="p-6 glass-panel-light rounded-3xl flex items-center space-x-5 max-w-sm">
              <div className="h-14 w-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                <Star className="h-7 w-7 fill-current" />
              </div>
              <div className="text-left font-sans">
                <div className="flex items-center space-x-1">
                  <span className="text-xl font-display font-black text-[#0A192F] dark:text-white">{clinicInfo.rating}</span>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">/ 5.0 Rating</span>
                </div>
                <div className="flex text-amber-500 py-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-slate-550 dark:text-slate-450 font-medium">{clinicInfo.reviewCount} Patient Reviews</p>
              </div>
            </div>

            {/* Indicators / Slider Nav Controls below left column on desktop */}
            <div className="hidden lg:flex items-center space-x-3.5 pt-4">
              <button
                onClick={handlePrev}
                className="p-3 bg-white/50 dark:bg-slate-905 dark:hover:bg-slate-800/80 rounded-xl border border-white/60 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex space-x-1.5">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentIndex === idx ? 'w-6 bg-[#0A192F] dark:bg-cyan-500' : 'w-2 bg-slate-305 dark:bg-slate-700'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="p-3 bg-white/50 dark:bg-slate-905 dark:hover:bg-slate-800/80 rounded-xl border border-white/60 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-all cursor-pointer shadow-sm active:scale-95"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Right Block: Big Testimonial slide card container */}
          <div className="lg:col-span-1 border-l border-slate-200/50 dark:border-slate-805 hidden lg:block h-32 justify-self-center pointer-events-none"></div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-auto max-w-xl mx-auto">
              
              {/* Huge stylistic medical quote quote-mark */}
              <div className="absolute -top-6 -left-4 text-slate-200 dark:text-slate-900/40 h-20 w-20 flex justify-center items-center pointer-events-none -z-10 animate-pulse">
                <Quote className="h-16 w-16 opacity-30 fill-current" />
              </div>

              {/* Slider Panel Card */}
              <div className="relative glass-panel-light p-8 sm:p-10 rounded-[32px] shadow-lg flex flex-col justify-between text-left h-full min-h-[300px]">
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-6"
                  >
                    {/* Rating star sequence and clinical condition stamp */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex text-amber-500">
                        {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>

                      {reviews[currentIndex].diseaseTreat && (
                        <span className="text-[10px] font-sans font-bold px-2.5 py-1 bg-cyan-50 dark:bg-cyan-950/40 text-cyan-705 dark:text-cyan-400 rounded-full border border-cyan-150/30 uppercase tracking-wider">
                          Treatment: {reviews[currentIndex].diseaseTreat}
                        </span>
                      )}
                    </div>

                    {/* Testimonial Core Quote */}
                    <p className="text-base sm:text-lg font-sans text-slate-700 dark:text-slate-200 leading-relaxed italic">
                      “{reviews[currentIndex].text}”
                    </p>

                    {/* Review Author credentials and badge */}
                    <div className="flex items-center space-x-3.5 pt-4 border-t border-slate-200/50 dark:border-slate-800/40">
                      <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-sm text-slate-700 dark:text-slate-350">
                        {reviews[currentIndex].name.split(' ').map(part => part[0]).join('')}
                      </div>
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <span className="font-display font-bold text-sm text-slate-900 dark:text-white leading-none">
                            {reviews[currentIndex].name}
                          </span>
                          <span className="inline-flex items-center text-[10px] text-emerald-500 dark:text-emerald-400 font-bold bg-emerald-500/10 dark:bg-emerald-500/5 px-1.5 py-0.5 rounded-full">
                            <CheckCircle2 className="h-3 w-3 mr-0.5 fill-current text-emerald-500" />
                            Verified Patient
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400 dark:text-slate-500">{reviews[currentIndex].date}</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

              </div>
            </div>

            {/* Mobile slider controls */}
            <div className="flex lg:hidden items-center justify-center space-x-3.5 pt-6">
              <button
                onClick={handlePrev}
                className="p-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              
              <div className="flex space-x-1.5">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentIndex === idx ? 'w-5 bg-blue-600 dark:bg-cyan-400' : 'w-2 bg-slate-300 dark:bg-slate-700'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="p-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
