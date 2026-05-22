import React from 'react';
import { motion } from 'motion/react';
import { Phone, Navigation2, Clock, MapPin, AlertTriangle, ShieldCheck } from 'lucide-react';
import { clinicInfo } from '../data';

export const ContactSection: React.FC = () => {
  // Exact clinic location query parameter
  const encodedAddress = encodeURIComponent(clinicInfo.address);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="contact" className="relative py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 font-sans">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-cyan-50/80 border border-cyan-100 text-cyan-700 dark:bg-cyan-950/40 dark:border-cyan-800/40 dark:text-cyan-400 text-[11px] font-bold uppercase tracking-wider mb-3"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Visit DBG Gastro Care</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A192F] dark:text-white tracking-tight"
          >
            Contact & Location Map Details
          </motion.h2>
          <div className="h-1 w-12 bg-cyan-500 dark:bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Info Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Communication cards */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between space-y-6 text-left">
            
            <div className="space-y-4">
              {/* Location Card */}
              <div className="p-5 rounded-3xl glass-panel-light flex items-start space-x-4">
                <div className="h-10 w-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-[#0A192F] dark:text-white">Clinic Address</h4>
                  <p className="text-xs text-slate-505 dark:text-slate-400 mt-1.5 leading-relaxed font-sans">
                    {clinicInfo.address}
                  </p>
                  <a
                    href="https://maps.google.com/?q=1533,+C+and+B,+Anikethana+Rd,+Kuvempu+Nagara,+Mysuru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-[11px] font-bold text-cyan-700 dark:text-cyan-400 mt-3 hover:underline"
                  >
                    <Navigation2 className="h-3 w-3" />
                    <span>Get Directions on Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Timing clock card */}
              <div className="p-5 rounded-3xl glass-panel-light flex items-start space-x-4">
                <div className="h-10 w-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-[#0A192F] dark:text-white">Timings & Availability</h4>
                  <p className="text-xs text-slate-505 dark:text-slate-400 mt-1 leading-relaxed font-sans">
                    <strong>Every Day:</strong> 6:00 PM to 9:30 PM (Evening OPD)
                  </p>
                  <div className="flex items-center text-[10px] text-green-700 dark:text-green-400 font-bold mt-2 bg-green-500/10 self-start px-2 py-0.5 rounded-full">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse mr-1"></span>
                    OPD open on prior appointment check
                  </div>
                </div>
              </div>

              {/* Touch communication buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2 font-sans">
                <a
                  href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center space-x-2 bg-[#0A192F] hover:bg-slate-800 text-white py-3.5 rounded-full text-xs sm:text-sm font-bold shadow-md shadow-navy-900/10 transition-all cursor-pointer"
                >
                  <Phone className="h-4.5 w-4.5 text-cyan-400" />
                  <span>Call: +91 90192 70985</span>
                </a>

                <a
                  href="https://wa.me/918217686386?text=Hello%20Dr.%20Deepak%20Gowda,%20I'd%20like%20to%20schedule%20a%20private%20gastroenterology%20consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-505 text-white py-3.5 rounded-full text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
                >
                  <svg className="h-4.5 w-4.5 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.863-9.864.001-2.63-1.023-5.101-2.88-6.961-1.855-1.86-4.324-2.883-6.958-2.884-5.437 0-9.863 4.419-9.866 9.865-.001 1.836.486 3.632 1.408 5.204l-.955 3.498 3.587-.941zm12.18-7.53c-.307-.154-1.817-.897-2.097-.999-.281-.102-.485-.154-.689.154-.204.307-.791.999-.97 1.199-.18.203-.359.224-.666.072-.307-.152-1.298-.478-2.471-1.527-.913-.815-1.53-1.82-1.71-2.129-.18-.309-.018-.477.13-.63.132-.133.307-.359.459-.538.152-.18.204-.309.307-.513.102-.204.051-.385-.026-.538-.077-.154-.689-1.66-1.947-2.314-.251-.102-.501-.154-.75-.154-.204 0-.309.051-.459.204-.152.152-.513.513-.767 1.025s-.513 1.025-.513 1.537c0 .513.152 1.025.359 1.537.459.921 1.171 1.843 2.051 2.611.88.769 1.832 1.346 2.857 1.731.513.205 1.025.308 1.537.308.513 0 1.025-.102 1.537-.308.204-.084.767-.359 1.025-.615.256-.256.513-.513.513-1.025 0-.154-.102-.308-.152-.359z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Emergency Info Guidance */}
            <div className="p-5 rounded-3xl bg-amber-500/5 dark:bg-amber-950/20 border border-amber-500/20 flex flex-col space-y-3 font-sans">
              <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <span className="font-display font-bold text-xs uppercase tracking-wider">Emergency Guidelines</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                If you are experiencing severe, high-grade symptoms such as extreme sudden vomiting of blood (hematemesis), rapid appendicitis localized muscle guarding, or active bowel blockages details, please go directly to the emergency room or page our coordinate dispatch line at <span className="font-bold text-slate-800 dark:text-white font-mono">{clinicInfo.emergencyPhone}</span> instantly.
              </p>
              <div className="flex items-center space-x-2 bg-white/40 dark:bg-slate-900/35 p-2 rounded-xl text-[10px] text-slate-400 border border-slate-100 dark:border-slate-800/40 font-mono">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                <span>On-call clinical support is active for severe issues.</span>
              </div>
            </div>

          </div>

          {/* Right Block: Embedded google maps frame */}
          <div className="lg:col-span-1 border-l border-slate-100 dark:border-slate-800 hidden lg:block h-72 justify-self-center pointer-events-none"></div>

          <div className="lg:col-span-6 relative flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full h-full min-h-[300px] lg:min-h-0 relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white shadow-md"
            >
              {/* Maps Frame */}
              <iframe
                title="DBG Gastro Care Kuvempu Nagar Map Location"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '340px' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="brightness-95 dark:brightness-90 contrast-[1.02] dark:contrast-[1.08] dark:invert dark:hue-rotate-180"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
