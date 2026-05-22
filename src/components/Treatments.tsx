import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkle, ArrowRight, ShieldCheck, X, CheckCircle } from 'lucide-react';
import { treatments } from '../data';
import { MedicalIcon } from './MedicalIcon';
import { Treatment } from '../types';

interface TreatmentsProps {
  onOpenBooking: (treatmentTitle?: string) => void;
}

export const Treatments: React.FC<TreatmentsProps> = ({ onOpenBooking }) => {
  const [activeTreatment, setActiveTreatment] = useState<Treatment | null>(null);

  return (
    <section id="treatments" className="relative py-20 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 transition-colors duration-300 overflow-hidden">
      
      {/* Glow Backdrops */}
      <div className="absolute top-1/10 right-1/10 h-80 w-80 glow-cyan rounded-full opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-cyan-50/80 border border-cyan-100 text-cyan-700 dark:bg-cyan-950/40 dark:border-cyan-800/40 dark:text-cyan-400 text-[11px] font-bold uppercase tracking-wider mb-3"
          >
            <Sparkle className="h-3.5 w-3.5" />
            <span>Advanced Specialties & Procedures</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A192F] dark:text-white tracking-tight"
          >
            Expert Diagnoses & Modern Surgical Treatments
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-3 max-w-xl mx-auto font-sans font-medium">
            Click on any specialty below to learn about symptoms, treatment methods, and diagnostic solutions available.
          </p>
          <div className="h-1 w-12 bg-cyan-500 dark:bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((tr, index) => (
            <motion.div
              key={tr.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setActiveTreatment(tr)}
              className="group relative flex flex-col justify-between glass-panel-light p-6 rounded-3xl shadow-sm hover:shadow-xl hover:border-cyan-500/35 dark:hover:border-cyan-400/35 transition-all duration-300 cursor-pointer overflow-hidden text-left"
            >
              {/* Dynamic hover-glow gradient backing */}
              <div className="absolute -inset-px bg-gradient-to-b from-cyan-500/5 via-cyan-500/0 to-cyan-500/5 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300 pointer-events-none" />

              <div>
                {/* Icon Wrapper */}
                <div className="h-12 w-12 rounded-xl bg-cyan-500/5 dark:bg-slate-800/85 border border-cyan-100 dark:border-slate-800 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shadow-inner group-hover:bg-[#0A192F] dark:group-hover:bg-cyan-500 group-hover:text-white dark:group-hover:text-navy-950 transition-all duration-300">
                  <MedicalIcon name={tr.iconName} className="h-6 w-6" />
                </div>

                <h3 className="font-display font-bold text-[#0A192F] dark:text-white text-lg mt-5 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {tr.title}
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2.5 line-clamp-3 leading-relaxed">
                  {tr.description}
                </p>
              </div>

              {/* Action Trigger Link */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200/50 dark:border-slate-800/50 text-xs font-semibold text-slate-650 dark:text-slate-300 group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                <span className="font-sans">Explore Symptoms</span>
                <div className="p-1 rounded-full bg-slate-100 dark:bg-slate-805 group-hover:bg-cyan-600/10 group-hover:text-cyan-650 dark:group-hover:bg-cyan-500/10 dark:group-hover:text-cyan-400 transition-all">
                  <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Detail Modal (AnimatePresence) */}
        <AnimatePresence>
          {activeTreatment && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-sm">
              {/* Modal backing */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveTreatment(null)}
                className="absolute inset-0"
              />

              {/* Modal panel card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: 'spring', duration: 0.4 }}
                className="relative bg-white/75 dark:bg-[#0A192F]/70 border border-white/60 dark:border-slate-800/80 backdrop-blur-2xl rounded-[32px] overflow-hidden max-w-2xl w-full shadow-2xl z-10 text-left"
              >
                {/* Top Colored Header bar */}
                <div className="bg-[#0A192F] dark:bg-slate-900/60 p-6 text-white border-b border-white/10 flex justify-between items-center">
                  <div className="flex items-center space-x-3.5 font-sans">
                    <div className="h-12 w-12 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                      <MedicalIcon name={activeTreatment.iconName} className="h-6 w-6 text-cyan-400" />
                    </div>
                    <div>
                      <span className="text-cyan-400 text-xs uppercase tracking-wider font-extrabold font-mono">Procedure Diagnostic Specialty</span>
                      <h4 className="text-xl sm:text-2xl font-display font-bold leading-tight mt-0.5">{activeTreatment.title}</h4>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveTreatment(null)}
                    className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Info Area */}
                <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                  
                  {/* Summary */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400 tracking-wider">Overview & Purpose</p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                      {activeTreatment.description}
                    </p>
                  </div>

                  {/* Core Symptoms Treated */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400 tracking-wider">Symptoms Evaluated</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeTreatment.symptoms.map((sym, idx) => (
                        <div key={idx} className="flex items-center space-x-2 bg-white/50 dark:bg-slate-900/40 p-2.5 rounded-xl border border-white/60 dark:border-slate-800/40">
                          <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                          <span className="text-xs font-medium text-slate-650 dark:text-slate-300">{sym}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Scientific Details */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400 tracking-wider">Expert Clinical Approach</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {activeTreatment.details}
                    </p>
                  </div>

                  {/* Extra inclusion badge */}
                  <div className="flex items-center space-x-2 p-3 bg-cyan-500/5 dark:bg-slate-850/40 border border-cyan-500/10 dark:border-slate-800/40 rounded-xl text-slate-600 dark:text-slate-400">
                    <ShieldCheck className="h-4.5 w-4.5 text-cyan-600 dark:text-cyan-450 shrink-0" />
                    <span className="text-xs font-medium">All procedures at DBG Gastro Care follow state-of-the-art diagnostic, surgical, and laparoscopic security rules.</span>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/80 flex flex-col sm:flex-row gap-2.5">
                    <button
                      onClick={() => {
                        const title = activeTreatment.title;
                        setActiveTreatment(null);
                        onOpenBooking(title);
                      }}
                      className="flex-1 bg-[#0A192F] hover:bg-slate-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-navy-950 py-3 rounded-full font-bold text-sm text-center shadow-lg shadow-navy-900/10 cursor-pointer transition active:scale-95"
                    >
                      Book Appointment for {activeTreatment.title}
                    </button>
                    <button
                      onClick={() => setActiveTreatment(null)}
                      className="border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-white/40 dark:hover:bg-slate-850 px-5 py-3 rounded-full text-sm font-medium transition cursor-pointer"
                    >
                      Close Details
                    </button>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
