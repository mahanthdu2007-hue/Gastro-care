import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Stethoscope, Mail, Phone, Clock, MapPin, Heart, ArrowUp } from 'lucide-react';
import { clinicInfo } from '../data';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const footerLinks = [
    { name: 'Dr. Deepak Gowda', href: '#doctor' },
    { name: 'Gynaecology & Gastro Care', href: '#home' },
    { name: 'Treatments OPD', href: '#treatments' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Clinic Gallery', href: '#gallery' },
    { name: 'Patient Reviews', href: '#reviews' },
    { name: 'Contact Map', href: '#contact' },
  ];

  return (
    <footer className="relative bg-[#0A192F] text-slate-400 pt-16 pb-8 transition-colors duration-300 border-t border-white/5">
      
      {/* Absolute anchor back-to-top button */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <button
          onClick={handleScrollToTop}
          className="h-10 w-10 rounded-full bg-cyan-500 hover:bg-cyan-400 text-white flex items-center justify-center shadow-lg cursor-pointer transition transform active:scale-95 hover:-translate-y-0.5"
          title="Scroll up"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-left">
          
          {/* Col 1: Clinic Brand block */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-9 w-9 rounded-lg bg-cyan-500 flex items-center justify-center text-navy-950 font-black text-base">
                DBG
              </div>
              <span className="font-display font-black text-white text-base tracking-tight">
                {clinicInfo.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
              Best Gastroenterologist & Advanced Digestive Care in Kuvempu Nagara, Mysuru. Providing high-end clinical diagnosis, laparoscopy surgeries, and compassionate consults.
            </p>
            <div className="flex items-center space-x-2 text-[11px] text-[#0A192F] dark:text-cyan-400 bg-white/10 dark:bg-slate-950 p-2 rounded-xl border border-white/10 dark:border-slate-800 self-start w-fit">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse"></span>
              <span className="text-white">Accepting New Patients Today</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-100">
              Useful Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="hover:text-cyan-400 transition"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Practical Details */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-100">
              Address & Timing
            </h4>
            <div className="space-y-3 text-xs leading-relaxed font-sans">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>1533, C and B, Anikethana Rd, Kuvempu Nagara, Mysuru, KA - 570023</span>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p>Everyday Evening OPD</p>
                  <p className="text-slate-400">6:00 PM – 9:30 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Rapid Reserver block */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-100">
              Quick Appointment
            </h4>
            <p className="text-xs leading-relaxed text-slate-400 font-sans">
              Skip waiting lines by scheduling your evening consultations online immediately.
            </p>
            <button
              onClick={onOpenBooking}
              className="flex items-center justify-center space-x-2 w-full bg-cyan-500 hover:bg-cyan-400 text-white dark:text-navy-950 py-3 rounded-full text-xs font-bold shadow-lg shadow-cyan-950/10 cursor-pointer transition active:scale-95"
            >
              <Calendar className="h-4 w-4 mr-0.5" />
              <span>Book Appointment online</span>
            </button>
            <div className="flex justify-center md:justify-start items-center space-x-2 text-[10px] text-slate-500 text-center">
              <span>LGBTQ+ Friendly</span>
              <span>•</span>
              <span>Card / Cash Accepted</span>
            </div>
          </div>

        </div>

        {/* Divider and copyright details */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-center flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-500 gap-4">
          <p>© {currentYear} DBG Gastro Care Clinic. All Rights Reserved.</p>
          <div className="flex items-center space-x-1 justify-center">
            <span>Designed with care for Dr. Deepak Gowda</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-current" />
            <span>in Mysuru</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
