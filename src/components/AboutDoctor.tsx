import React from 'react';
import { motion } from 'motion/react';
import { Award, GraduationCap, CheckCircle2, Star, CalendarDays, ThumbsUp } from 'lucide-react';
import { doctorInfo, clinicInfo } from '../data';

interface AboutDoctorProps {
  onOpenBooking: () => void;
}

export const AboutDoctor: React.FC<AboutDoctorProps> = ({ onOpenBooking }) => {
  return (
    <section id="doctor" className="relative py-20 bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-900 transition-colors duration-300 overflow-hidden">
      
      {/* Structural Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-cyan-50/80 border border-cyan-100 text-cyan-700 dark:bg-cyan-950/40 dark:border-cyan-800/40 dark:text-cyan-400 text-[11px] font-bold uppercase tracking-wider mb-3"
          >
            <Award className="h-3.5 w-3.5" />
            <span>Meet Our Chief Medical Director</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A192F] dark:text-white tracking-tight"
          >
            Leading Gastroenterologist & Liver Specialist
          </motion.h2>
          <div className="h-1 w-12 bg-cyan-500 dark:bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Portrait Portrait Photo Left */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200/50 dark:border-slate-800 bg-slate-100 dark:bg-slate-800"
            >
              {/* Top luxury badge */}
              <div className="absolute top-4 left-4 z-10 bg-slate-900/85 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 text-white flex items-center space-x-1 text-xs font-mono font-medium shadow-md">
                <GraduationCap className="h-4 w-4 text-cyan-400" />
                <span>DM (Gastroenterology)</span>
              </div>

              {/* Doctor portrait second view (different display style) */}
              <img
                src={doctorInfo.portraitUrl}
                alt="Dr. Deepak Gowda Portrait"
                className="w-full object-cover max-h-[500px] hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Experience Flag Badge */}
              <div className="absolute bottom-6 right-6 bg-gradient-to-tr from-blue-700 to-cyan-600 p-4 rounded-xl text-white shadow-lg text-left max-w-[150px]">
                <p className="text-2xl font-display font-extrabold leading-none">{doctorInfo.experienceYears}+ Yrs</p>
                <p className="text-[11px] text-blue-150 font-medium leading-tight mt-1">Excellence in Gastroenterology</p>
              </div>
            </motion.div>
          </div>

          {/* Bio Data Content Right */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4 text-left"
            >
              <h3 className="text-3xl font-display font-bold text-[#0A192F] dark:text-white">
                {doctorInfo.name}
              </h3>
              <p className="text-sm font-semibold text-cyan-705 dark:text-cyan-400 uppercase tracking-widest font-mono">
                {doctorInfo.title}
              </p>
              
              <div className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center space-x-2">
                <span className="bg-cyan-500/10 dark:bg-slate-800 px-2.5 py-1 rounded-full border border-cyan-100/40 dark:border-slate-705/30 text-cyan-700 dark:text-cyan-300 text-xs font-bold font-sans">
                  {doctorInfo.qualifications}
                </span>
                <span>•</span>
                <span className="font-sans font-bold text-xs text-slate-500 uppercase tracking-wider">Bengaluru & Mysuru Trained Alumni</span>
              </div>

              <blockquote className="border-l-4 border-cyan-500 dark:border-cyan-400 pl-4 py-1.5 text-slate-650 dark:text-slate-300 italic text-base leading-relaxed">
                “Dr. Deepak Gowda is known for compassionate patient care and advanced gastroenterology treatment. Patients appreciate his clear explanations, calm approach, and highly successful treatment outcomes.”
              </blockquote>

              <p className="text-slate-650 dark:text-slate-300 text-sm leading-relaxed">
                {doctorInfo.bio}
              </p>
            </motion.div>

            {/* Quick stats counter */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2"
            >
              <div className="glass-panel-light p-4 rounded-2xl text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Consultations</span>
                <p className="text-2xl font-display font-black text-[#0A192F] dark:text-white mt-1">15,000+</p>
              </div>

              <div className="glass-panel-light p-4 rounded-2xl text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Laparoscopic</span>
                <p className="text-2xl font-display font-black text-cyan-605 dark:text-cyan-305 mt-1">1,200+</p>
              </div>

              <div className="glass-panel-light p-4 rounded-2xl text-left col-span-2 sm:col-span-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Verified Rating</span>
                <div className="flex items-baseline space-x-1 px-0.5 mt-1">
                  <p className="text-2xl font-display font-black text-[#0A192F] dark:text-white">4.8</p>
                  <div className="flex text-amber-500 text-xs shrink-0 self-center">
                    <Star className="h-4 w-4 fill-current text-amber-500" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Bullet points of Trust */}
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-2.5 text-left"
            >
              <p className="text-slate-900 dark:text-slate-200 text-sm font-semibold uppercase tracking-wide">Key Clinical Excellence Fields:</p>
              {doctorInfo.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm text-slate-600 dark:text-slate-350">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 pt-3 justify-start font-sans"
            >
              <button
                onClick={onOpenBooking}
                className="flex items-center justify-center space-x-2 bg-[#0A192F] hover:bg-slate-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-navy-950 font-bold px-7 py-3.5 rounded-full shadow-lg shadow-navy-900/15 cursor-pointer transition active:scale-98"
              >
                <CalendarDays className="h-4.5 w-4.5 text-cyan-400 dark:text-navy-955 mr-1" />
                <span>Reserve Consultation Slot</span>
              </button>

              <a
                href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center space-x-2 border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 hover:bg-slate-50/70 text-slate-850 dark:text-slate-200 font-bold px-7 py-3.5 rounded-full transition shadow-sm active:scale-98 backdrop-blur-sm"
              >
                <ThumbsUp className="h-4.5 w-4.5 text-cyan-600 dark:text-cyan-450 mr-1" />
                <span>Ask Second Opinion</span>
              </a>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};
