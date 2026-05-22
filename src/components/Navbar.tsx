import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Phone, Calendar } from 'lucide-react';
import { clinicInfo } from '../data';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleTheme, onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Dr. Deepak', href: '#doctor' },
    { name: 'Treatments', href: '#treatments' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      // Offset for sticky header
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-panel-light shadow-md border-b border-white/60 dark:border-slate-800/40 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#home" 
              onClick={(e) => handleScrollTo(e, '#home')}
              className="flex items-center space-x-2 group focus:outline-none"
            >
              <div className="h-10 w-10 rounded-xl bg-[#0A192F] dark:bg-cyan-900/40 flex items-center justify-center text-white dark:text-cyan-400 border border-transparent dark:border-cyan-500/25 shadow-lg shadow-navy-900/10 group-hover:scale-105 transition-transform duration-200">
                <span className="font-display font-bold text-lg text-white dark:text-cyan-455">DBG</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-[15px] sm:text-base tracking-tight text-[#0A192F] dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors duration-200">
                  DBG <span className="text-cyan-600 font-bold">Gastro Care</span>
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 leading-none">
                  Advanced Clinic
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-white/40 dark:hover:bg-slate-800/20 transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Utility / CTA */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Day timing flag */}
              <div className="flex items-center text-xs font-mono px-2.5 py-1 bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-100/50 dark:border-cyan-800/30 text-cyan-700 dark:text-cyan-455 rounded-full">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse mr-1.55"></span>
                Opens at 6 PM
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl border border-slate-200/60 dark:border-slate-800 bg-white/65 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all shadow-sm cursor-pointer"
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDarkMode ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
              </button>

              {/* Express Call */}
              <a
                href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-450 text-sm font-semibold bg-white/60 dark:bg-slate-800/30 border border-slate-250/25 dark:border-slate-800/30 px-3 py-2 rounded-xl transition-all"
              >
                <Phone className="h-[14px] w-[14px] text-cyan-600" />
                <span>Call Clinic</span>
              </a>

              {/* Highlight Session CTA */}
              <button
                onClick={onOpenBooking}
                className="relative overflow-hidden group bg-[#0A192F] hover:bg-slate-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-navy-950 font-bold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-navy-900/15 cursor-pointer transition-all duration-300 active:scale-95 flex items-center space-x-1.5"
              >
                <Calendar className="h-[15px]. w-[15px]. mr-0.5" />
                <span>Book Appointment</span>
              </button>
            </div>

            {/* Mobile Actions Combo & Trigger */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300"
              >
                {isDarkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Backdrop & Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-18 z-40 lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono pb-2 border-b border-slate-100 dark:border-slate-800">
                <div className="bg-slate-50 dark:bg-slate-800/40 py-2 rounded-lg text-slate-500 dark:text-slate-400">
                  📍 Kuvempu Nagara
                </div>
                <div className="bg-green-50 dark:bg-green-950/20 py-2 rounded-lg text-green-700 dark:text-green-400 font-medium">
                  🟢 Opens at 6 PM
                </div>
              </div>

              <div className="space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="block px-4 py-2.5 rounded-xl text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-blue-600 dark:hover:text-cyan-400 transition"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="pt-2 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center space-x-2 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Us</span>
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="flex items-center justify-center space-x-1.5 bg-[#0A192F] dark:bg-cyan-500 text-white dark:text-navy-950 py-3 rounded-full text-sm font-bold shadow-md cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Now</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
