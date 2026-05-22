import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowRight, Activity, Sparkles, Heart } from 'lucide-react';
import { features } from '../data';
import { MedicalIcon } from './MedicalIcon';

export const WhyChoose: React.FC = () => {
  return (
    <section id="why-us" className="relative py-20 bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900 transition-colors duration-300">
      
      {/* Background decorations */}
      <div className="absolute top-1/2 left-10 w-72 h-72 glow-indigo rounded-full opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-cyan-50/80 border border-cyan-100 text-cyan-700 dark:bg-cyan-950/40 dark:border-cyan-800/40 dark:text-cyan-400 text-[11px] font-bold uppercase tracking-wider mb-3"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Top Clinical Integrity</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A192F] dark:text-white tracking-tight"
          >
            Why Patients Choose DBG Gastro Care
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-3 max-w-xl mx-auto font-sans font-medium">
            Providing high-integrity private healthcare with precision diagnostics, keyhole surgeries, and supportive care.
          </p>
          <div className="h-1 w-12 bg-cyan-500 dark:bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Features Bento Style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, index) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="p-7 rounded-3xl glass-panel-light flex flex-col justify-between hover:shadow-lg hover:border-cyan-500/20 dark:hover:border-cyan-400/20 transition-all duration-300 text-left"
            >
              <div>
                {/* Accent mini light bubble */}
                <div className="inline-flex p-3 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 mb-6">
                  <MedicalIcon name={feat.iconName} className="h-5 w-5" />
                </div>

                <h3 className="font-display font-bold text-[#0A192F] dark:text-white text-lg">
                  {feat.title}
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  {feat.description}
                </p>
              </div>

              {/* Decorative detail lines */}
              <div className="h-0.5 w-6 bg-cyan-550/25 dark:bg-cyan-500/25 rounded mt-6 group-hover:w-12 transition-all duration-300"></div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Trust Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 rounded-[32px] bg-[#0A192F] dark:bg-slate-900/60 border border-[#0A192F]/80 dark:border-slate-800/85 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl backdrop-blur-md"
        >
          <div className="flex items-center space-x-3 text-left">
            <div className="bg-white/10 p-3 rounded-full hidden sm:block">
              <Sparkles className="h-6 w-6 text-cyan-350" />
            </div>
            <div>
              <p className="font-display font-bold text-base sm:text-lg">Need Immediate Diagnostic Consultation?</p>
              <p className="text-xs text-slate-300 mt-0.5">Call Dr. Deepak Gowda directly to arrange a rapid screening slot or receive specialized guidance.</p>
            </div>
          </div>
          <a
            href="tel:+919019270985"
            className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-3 rounded-full font-bold text-xs sm:text-sm shadow-lg shadow-cyan-900/40 transition whitespace-nowrap"
          >
            Direct Call Support: +91 90192 70985
          </a>
        </motion.div>

      </div>
    </section>
  );
};
