import React from 'react';
import { motion } from 'motion/react';
import { Star, Shield, Award, Sparkles, Phone, CalendarCheck, Check, Heart, Stethoscope, ArrowRight } from 'lucide-react';
import { clinicInfo, stats } from '../data';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="home" className="relative pt-24 pb-20 md:pt-32 md:pb-28 lg:pt-36 lg:pb-32 overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 transition-colors duration-300">
      
      {/* Background Animated Ambient Glows */}
      <div className="absolute top-1/4 left-1/10 h-96 w-96 glow-indigo rounded-full opacity-70 animate-pulse duration-[6000ms]"></div>
      <div className="absolute bottom-1/4 right-1/10 h-96 w-96 glow-cyan rounded-full opacity-60 animate-pulse duration-[8000ms]"></div>

      {/* Grid subtle decorative pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] dark:bg-[linear-gradient(to_right,rgba(148,163,184,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.015)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex self-start items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-50/70 border border-cyan-100 text-[12px] font-bold uppercase tracking-wider text-cyan-700 dark:bg-cyan-950/40 dark:border-cyan-800/40 dark:text-cyan-400 font-sans shadow-sm"
            >
              <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse mr-1"></span>
              <span>Advanced Speciality Clinic</span>
              <span className="h-1 w-1 rounded-full bg-cyan-300 dark:bg-cyan-700"></span>
              <div className="flex items-center text-amber-500 font-bold">
                <Star className="h-3 w-3 fill-current mr-0.5" />
                <span>4.8 Rating</span>
              </div>
            </motion.div>

            {/* Main Title Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0A192F] dark:text-white tracking-tight leading-[1.1]"
            >
              Advanced Gastro & <br />
              <span className="bg-gradient-to-r from-[#0A192F] to-cyan-600 bg-clip-text text-transparent dark:from-cyan-455 dark:to-blue-400">
                Liver Care
              </span>
            </motion.h1>

            {/* Subheading text */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-sans max-w-xl"
            >
              Expert diagnosis and treatment for gastric, liver, digestive, and laparoscopic conditions with compassionate patient care.
            </motion.p>

            {/* Feature short checkmarks list */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-1.5 max-w-md text-slate-700 dark:text-slate-300 text-sm font-medium"
            >
              <div className="flex items-center space-x-2">
                <span className="h-[18px] w-[18px] rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-cyan-400 flex items-center justify-center">
                  <Check className="h-3 w-3 stroke-[3px]" />
                </span>
                <span>LGBTQ+ Welcoming Clinic</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="h-[18px] w-[18px] rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-cyan-400 flex items-center justify-center">
                  <Check className="h-3 w-3 stroke-[3px]" />
                </span>
                <span>Top Gut & Liver Specialist</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="h-[18px] w-[18px] rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-cyan-400 flex items-center justify-center">
                  <Check className="h-3 w-3 stroke-[3px]" />
                </span>
                <span>Modern Surgical Methods</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="h-[18px] w-[18px] rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-cyan-400 flex items-center justify-center">
                  <Check className="h-3 w-3 stroke-[3px]" />
                </span>
                <span>Gentle Diagnostic Endoscopy</span>
              </div>
            </motion.div>

            {/* CTAs Row */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 pt-3"
            >
              <button
                onClick={onOpenBooking}
                className="flex items-center justify-center space-x-2 bg-[#0A192F] hover:bg-slate-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-navy-950 font-bold px-7 py-3.5 rounded-full shadow-lg shadow-navy-900/15 cursor-pointer transition-all active:scale-98"
              >
                <CalendarCheck className="h-5 w-5" />
                <span>Book Appointment</span>
              </button>

              <a
                href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center space-x-2 border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 hover:bg-slate-50/70 text-slate-850 dark:text-slate-200 font-bold px-7 py-3.5 rounded-full transition-all shadow-sm active:scale-98 backdrop-blur-sm"
              >
                <Phone className="h-4.5 w-4.5 text-cyan-600 dark:text-cyan-450" />
                <span>Call Clinic Now</span>
              </a>
            </motion.div>
          </div>

          {/* Right Hero Column: Premium Image Stack + Live Floaters */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Solid Ring Ambient Backing */}
            <div className="absolute inset-0 max-w-[340px] max-h-[340px] sm:max-w-[420px] sm:max-h-[420px] rounded-full border border-cyan-500/15 scale-105 pointer-events-none"></div>
            <div className="absolute inset-0 max-w-[340px] max-h-[340px] sm:max-w-[420px] sm:max-h-[420px] rounded-full border-2 border-dashed border-cyan-500/5 pointer-events-none animate-spin duration-[120000ms]"></div>

            {/* Main Rounded Portrait Picture Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden border-4 border-white/80 dark:border-slate-800 shadow-2xl max-w-[320px] sm:max-w-[380px] aspect-square bg-slate-100 dark:bg-slate-800"
            >
              <img
                src="/src/assets/images/doctor_portrait_1779451522557.png"
                alt="Dr. Deepak Gowda"
                className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              
              {/* Image Gradient Shade Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent"></div>
              
              {/* Doctor Details Label Overlay */}
              <div className="absolute bottom-4 left-4 right-4 glass-panel-light p-3.5 rounded-2xl border border-white/50 dark:border-slate-800/40 shadow-lg text-left">
                <span className="text-[10px] text-cyan-700 dark:text-cyan-400 font-extrabold uppercase tracking-widest">Lead Gastro Specialist</span>
                <p className="font-display font-black text-slate-900 dark:text-white text-base leading-snug">Dr. Deepak Gowda</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">MBBS, MD, DM (Gastroenterology)</p>
              </div>
            </motion.div>

            {/* Floating Stats UI Card 1: 4.8 Rating */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -top-3 -left-4 sm:-left-8 glass-panel-light p-3.5 rounded-2xl shadow-xl hover:shadow-2xl flex items-center space-x-2.5 max-w-[170px] cursor-default transition-all duration-300"
            >
              <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                <Star className="h-5 w-5 fill-current" />
              </div>
              <div className="text-left">
                <span className="text-xs text-slate-500 dark:text-slate-400 leading-none font-medium">Feedback</span>
                <p className="text-base font-bold font-display text-slate-905 dark:text-white leading-tight">4.8 Stars</p>
                <span className="text-[10px] text-slate-400 font-mono">139+ Reviews</span>
              </div>
            </motion.div>

            {/* Floating Stats UI Card 2: Treatments */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="absolute top-1/3 -right-6 sm:-right-10 glass-panel-light p-3.5 rounded-2xl shadow-xl hover:shadow-2xl flex items-center space-x-2.5 max-w-[170px] cursor-default transition-all duration-300"
            >
              <div className="h-10 w-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                <Award className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 leading-none font-medium text-cyan-600">Expertise</span>
                <p className="text-sm font-bold font-display text-slate-905 dark:text-white leading-tight">1000+ Cured</p>
                <span className="text-[9px] text-emerald-500 font-sans font-bold uppercase">Success Cases</span>
              </div>
            </motion.div>

            {/* Floating Stats UI Card 3: Advanced Gastro Care */}
            <motion.div
              initial={{ opacity: 0, x: -30, y: 30 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="absolute -bottom-6 -left-6 glass-panel-light p-3.5 rounded-2xl shadow-xl hover:shadow-2xl flex items-center space-x-2.5 max-w-[185px] cursor-default transition-all duration-300"
            >
              <div className="h-10 w-10 rounded-xl bg-cyan-500/15 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                <Shield className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 leading-none font-medium">Facility</span>
                <p className="text-xs font-bold font-display text-slate-905 dark:text-white leading-tight">Advanced Suite</p>
                <div className="flex items-center text-[10px] text-slate-400 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse mr-1"></span>
                  Laparoscopic Suite
                </div>
              </div>
            </motion.div>

            {/* Floating Stats UI Card 4: Trusted by Families */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: 30 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85 }}
              className="absolute -bottom-8 -right-6 glass-panel-light p-3.5 rounded-2xl shadow-xl hover:shadow-2xl flex items-center space-x-2.5 max-w-[160px] cursor-default transition-all duration-300"
            >
              <div className="h-10 w-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-cyan-400">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <div className="text-left">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 leading-none font-medium">Core Values</span>
                <p className="text-xs font-bold font-display text-slate-905 dark:text-white leading-tight">Family Trusted</p>
                <span className="text-[10px] text-slate-400">Empathetic Care</span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};
