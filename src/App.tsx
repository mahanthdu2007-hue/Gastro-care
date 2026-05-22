import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarRange, Activity, ShieldCheck, HeartPulse, Clock, Sparkle, Stethoscope } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutDoctor } from './components/AboutDoctor';
import { Treatments } from './components/Treatments';
import { WhyChoose } from './components/WhyChoose';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingForm } from './components/BookingForm';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    // Check local storage or default to light mode (luxury medical clinics prefer light theme by default)
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [preselectedTreatment, setPreselectedTreatment] = useState<string>('');
  const [showFloatingCTA, setShowFloatingCTA] = useState<boolean>(false);

  // Sync dark class on mount and theme state change
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Handle simulated loading screen effect for premium clinic branding on initial entry
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  // Show floating booking trigger when scrolling down the page
  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingCTA(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const handleOpenBooking = (treatmentTitle?: string) => {
    if (treatmentTitle) {
      setPreselectedTreatment(treatmentTitle);
    } else {
      setPreselectedTreatment('');
    }
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setPreselectedTreatment('');
  };

  return (
    <>
      {/* 1. Page Mounting Premium Loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-slate-905 bg-slate-900 flex flex-col items-center justify-center text-white"
          >
            <div className="relative flex flex-col items-center max-w-sm px-6 text-center space-y-6">
              
              {/* Outer pulsing ring */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.7, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                className="absolute h-24 w-24 rounded-full border-2 border-blue-500/30 dark:border-cyan-400/30"
              />

              {/* Heart rate or clinical check pulse logo */}
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                className="h-16 w-16 bg-gradient-to-tr from-blue-700 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20"
              >
                <Stethoscope className="h-8 w-8 text-white stroke-[2.5]" />
              </motion.div>

              <div className="space-y-2">
                <h1 className="font-display font-black text-2xl tracking-wide">
                  DBG Gastro Care
                </h1>
                <p className="text-xs text-slate-400 uppercase tracking-widest leading-none font-mono">
                  Loading Advanced Digestion & Liver Portal
                </p>
              </div>

              {/* Loader bars */}
              <div className="h-0.5 w-32 bg-slate-800 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.3, ease: 'easeInOut' }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-blue-500 to-cyan-400"
                />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Site Structure */}
      <div className="min-h-screen relative bg-slate-50/40 dark:bg-slate-950/80 text-slate-800 dark:text-slate-150 font-sans transition-colors duration-300 selection:bg-blue-600/30 overflow-hidden">
        
        {/* Background Mesh Gradients */}
        <div className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] bg-cyan-200/40 dark:bg-cyan-950/25 rounded-full blur-[130px] opacity-70 z-0 pointer-events-none" />
        <div className="absolute bottom-[-50px] left-[-50px] w-[500px] h-[500px] bg-blue-200/40 dark:bg-blue-950/25 rounded-full blur-[110px] opacity-70 z-0 pointer-events-none" />
        <div className="absolute top-[40%] left-[30%] w-[350px] h-[350px] bg-indigo-200/20 dark:bg-indigo-950/10 rounded-full blur-[100px] opacity-40 z-0 pointer-events-none" />
        
        {/* Transparent global glass Header section */}
        <Navbar
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Cinematic Welcome Hero banner */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* Lead Doctor Intro bio panel */}
        <AboutDoctor onOpenBooking={() => handleOpenBooking()} />

        {/* Procedures Specialties Grid */}
        <Treatments onOpenBooking={(title) => handleOpenBooking(title)} />

        {/* Bento Grid Features */}
        <WhyChoose />

        {/* Modern Clinical Facilities slideshow */}
        <Gallery />

        {/* Slide-out Testimonials */}
        <Reviews />

        {/* Location maps contact timing block */}
        <ContactSection />

        {/* Footer anchors list */}
        <Footer onOpenBooking={() => handleOpenBooking()} />

        {/* Core reserving overlay drawer/modal */}
        <AnimatePresence>
          {isBookingOpen && (
            <BookingForm
              isOpen={isBookingOpen}
              onClose={handleCloseBooking}
              preselectedTreatment={preselectedTreatment}
            />
          )}
        </AnimatePresence>

        {/* Floating Quick reserve sticky button overlay */}
        <AnimatePresence>
          {showFloatingCTA && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.8 }}
              className="fixed bottom-6 right-6 z-40"
            >
              <button
                onClick={() => handleOpenBooking()}
                className="group flex items-center space-x-2 bg-gradient-to-r from-blue-700 to-cyan-600 hover:from-blue-600 hover:to-cyan-500 text-white font-medium text-xs sm:text-sm px-4.5 py-3 rounded-full shadow-2xl shadow-blue-500/25 active:scale-95 transition cursor-pointer"
                title="Reserve Evening OPD Slot Now"
              >
                <CalendarRange className="h-4.5 w-4.5 group-hover:rotate-6 transition-transform" />
                <span>Book Evening OPD Slot</span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </>
  );
}
