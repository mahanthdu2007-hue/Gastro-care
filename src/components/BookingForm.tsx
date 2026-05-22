import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarCheck, Info, Check, Sparkles, Loader2, X, AlertCircle } from 'lucide-react';
import { treatments, clinicInfo } from '../data';

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedTreatment?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({ isOpen, onClose, preselectedTreatment }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    treatment: '',
    date: '',
    message: '',
    acceptTerms: true
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [tokenNumber, setTokenNumber] = useState('');

  // Auto set prepopulated treatment choice if modal is opened via a service card click
  useEffect(() => {
    if (preselectedTreatment) {
      setFormData(prev => ({ ...prev, treatment: preselectedTreatment }));
    } else {
      setFormData(prev => ({ ...prev, treatment: '' }));
    }
    // Clean up error state upon reopening
    setErrors({});
    setIsSuccess(false);
  }, [preselectedTreatment, isOpen]);

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Please provide your full name.';
    
    // Simple Indian phone number checkout validation
    const cleanPhone = formData.phone.trim().replace(/\s+/g, '');
    if (!cleanPhone) {
      tempErrors.phone = 'Please provide your contact number.';
    } else if (cleanPhone.length < 10) {
      tempErrors.phone = 'Please match a valid phone formatting.';
    }

    if (!formData.treatment) tempErrors.treatment = 'Please select a gastric or liver service.';
    if (!formData.date) tempErrors.date = 'Please choose a preferred timing date.';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const getWhatsAppUrl = (tokenId: string) => {
    const formattedDate = formData.date ? new Date(formData.date).toLocaleDateString('en-IN', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }) : formData.date;
    
    const messageText = `*NEW CLINIC APPOINTMENT REQUEST*\nDBG Gastro & Liver Care\n\n• *Token ID*: ${tokenId}\n• *Patient Name*: ${formData.name}\n• *Phone Number*: ${formData.phone}\n• *Selected Case/Procedure*: ${formData.treatment}\n• *Preferred Date*: ${formattedDate}${formData.message ? `\n• *Symptoms/Notes*: ${formData.message}` : ''}\n\n_Please confirm this appointment slot. Thank you!_`;
    return `https://wa.me/918217686386?text=${encodeURIComponent(messageText)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Generate appointment ID first so we have the token
    const randomId = 'DBG-' + Math.floor(1000 + Math.random() * 9000);
    setTokenNumber(randomId);

    // Simulate luxury clinic server dispatch delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      const whatsappUrl = getWhatsAppUrl(randomId);
      // Try to open WhatsApp automatically
      try {
        window.open(whatsappUrl, '_blank');
      } catch (err) {
        console.warn("Popup blocked, user can manual click the green action button on screen.", err);
      }
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0A192F]/65 backdrop-blur-md overflow-y-auto">
      
      {/* Tap backdrop to exit */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 350 }}
        className="relative bg-white/75 dark:bg-[#0A192F]/70 border border-white/60 dark:border-slate-800/80 backdrop-blur-2xl rounded-[32px] shadow-2xl overflow-hidden max-w-lg w-full z-10 text-left"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-150/40 text-slate-400 dark:text-slate-500 hover:text-slate-705 transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="booking-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-6 sm:p-8"
            >
              {/* Header Titles */}
              <div className="flex items-center space-x-2 text-cyan-600 dark:text-cyan-400 mb-2 font-sans">
                <CalendarCheck className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-widest font-mono">Premium Access</span>
              </div>
              <h3 className="text-2xl font-display font-black text-[#0A192F] dark:text-white leading-tight">
                Request Private Appointment
              </h3>
              <p className="text-slate-400 dark:text-slate-500 text-xs mt-1.5 mb-6">
                Fill in the details below. Our care coordinators will verify and confirm your clinic timing slot within 2 hours.
              </p>

              {/* Form elements */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Patient Name */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase text-slate-700 dark:text-slate-300">
                    Patient Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className={`w-full px-4 py-2.5 rounded-xl text-sm border bg-white/50 dark:bg-slate-900/40 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:bg-white dark:focus:bg-slate-900 transition ${
                      errors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-200/50 dark:border-slate-800/40 focus:border-cyan-500 dark:focus:border-cyan-400'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-red-500 font-medium flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Contact phone */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase text-slate-700 dark:text-slate-300">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. +91 90192 70985"
                    className={`w-full px-4 py-2.5 rounded-xl text-sm border bg-white/50 dark:bg-slate-900/40 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:bg-white dark:focus:bg-slate-900 transition ${
                      errors.phone ? 'border-red-500 focus:border-red-500' : 'border-slate-200/50 dark:border-slate-800/40 focus:border-cyan-500 dark:focus:border-cyan-400'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-[11px] text-red-500 font-medium flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Grid Split: Treatment selection and Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Treatment type selection */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-700 dark:text-slate-300">
                      Treatment Case *
                    </label>
                    <select
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2.5 rounded-xl text-sm border bg-white/50 dark:bg-slate-900/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:bg-white dark:focus:bg-slate-900 transition cursor-pointer ${
                        errors.treatment ? 'border-red-500' : 'border-slate-200/50 dark:border-slate-800/40 focus:border-cyan-500'
                      }`}
                    >
                      <option value="" disabled>Select Procedure</option>
                      {treatments.map(t => (
                        <option key={t.id} value={t.title}>{t.title}</option>
                      ))}
                    </select>
                    {errors.treatment && (
                      <p className="text-[11px] text-red-500 font-medium">{errors.treatment}</p>
                    )}
                  </div>

                  {/* Date selection picker */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase text-slate-700 dark:text-slate-300">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2.5 rounded-xl text-sm border bg-white/50 dark:bg-slate-900/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:bg-white dark:focus:bg-slate-900 transition cursor-pointer ${
                        errors.date ? 'border-red-500' : 'border-slate-200/50 dark:border-slate-800/40 focus:border-cyan-550'
                      }`}
                    />
                    {errors.date && (
                      <p className="text-[11px] text-red-500 font-medium">{errors.date}</p>
                    )}
                  </div>
                </div>

                {/* Message notes */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase text-slate-700 dark:text-slate-300">
                    Additional Symptoms / Notes (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={2}
                    placeholder="Briefly state symptoms to help Dr. Deepak understand beforehand"
                    className="w-full px-4 py-2 rounded-xl text-sm border border-slate-200/50 dark:border-slate-800/40 bg-white/50 dark:bg-slate-900/40 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 focus:bg-white transition"
                  />
                </div>

                {/* Subtle terms note */}
                <div className="bg-cyan-500/5 dark:bg-slate-850 p-3 rounded-2xl border border-cyan-500/10 dark:border-slate-800/40 text-slate-505 dark:text-slate-400 flex items-start space-x-2 font-sans">
                  <Info className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <p className="text-[10px] leading-relaxed">
                    By submitting, you agree to call coordinates from DBG Gastro Care. Standard timings are daily evening OPD.
                  </p>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full relative overflow-hidden bg-[#0A192F] hover:bg-slate-800 dark:bg-cyan-500 text-white dark:text-navy-950 font-bold py-3.5 rounded-full shadow-lg shadow-navy-950/10 cursor-pointer transition active:scale-98 flex items-center justify-center space-x-2 disabled:opacity-85 text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      <span>Verifying slot coordinates...</span>
                    </>
                  ) : (
                    <>
                      <CalendarCheck className="h-4.5 w-4.5" />
                      <span>Request Booking Slot</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="booking-success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="p-8 text-center space-y-6 font-sans"
            >
              {/* Animated green ring badge */}
              <div className="mx-auto h-16 w-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/5">
                <Check className="h-8 w-8 stroke-[3.5px] scale-100" />
              </div>

              {/* Title Header */}
              <div className="space-y-1.5">
                <h3 className="font-display font-black text-2xl text-[#0A192F] dark:text-white">
                  Appointment Requested!
                </h3>
                <p className="text-xs text-slate-550 dark:text-slate-400 leading-snug">
                  Welcome aboard, <span className="font-bold text-slate-800 dark:text-slate-200">{formData.name}</span>. Your details are compiled successfully.
                </p>
              </div>

              {/* Patient Badge summary */}
              <div className="bg-white/40 dark:bg-slate-850 p-5 rounded-3xl border border-[#0A192F]/10 dark:border-slate-800 text-left space-y-3.5 max-w-sm mx-auto">
                <div className="flex justify-between items-baseline self-center border-b border-dashed border-slate-200 dark:border-slate-850 pb-2">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Access Token ID</span>
                  <span className="font-mono text-sm font-black text-cyan-600 dark:text-cyan-400">{tokenNumber}</span>
                </div>

                <div className="grid grid-cols-2 gap-y-2 gap-x-2 text-xs">
                  <div>
                    <span className="text-slate-400 block mb-0.5">Assigned Specialist</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">Dr. Deepak Gowda</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Specialty chosen</span>
                    <span className="font-medium text-slate-850 dark:text-slate-200">{formData.treatment}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Scheduled Date</span>
                    <span className="font-medium text-slate-850 dark:text-slate-200">{formData.date}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5">Clinic Opening</span>
                    <span className="font-black text-emerald-500 font-sans uppercase tracking-tight text-[10px]">🟢 Starts 6:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Tips */}
              <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/25 max-w-sm mx-auto text-left flex items-start space-x-2">
                <Info className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-[10px] text-amber-800 dark:text-amber-400 leading-relaxed">
                  <span className="font-bold">Important Prep Tip:</span> If you are scheduled for diagnostic upper GI endoscopy scoping treatments, please do not eat solid foods for at least 6 hours prior to your slot.
                </p>
              </div>

              {/* Done / Final close button */}
              <div className="pt-2 flex flex-col space-y-2.5">
                <a
                  href={getWhatsAppUrl(tokenNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-full transition text-sm flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/15 cursor-pointer animate-pulse text-center"
                >
                  <svg className="h-5 w-5 fill-current text-white shrink-0" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.863-9.864.001-2.63-1.023-5.101-2.88-6.961-1.855-1.86-4.324-2.883-6.958-2.884-5.437 0-9.863 4.419-9.866 9.865-.001 1.836.486 3.632 1.408 5.204l-.955 3.498 3.587-.941zm12.18-7.53c-.307-.154-1.817-.897-2.097-.999-.281-.102-.485-.154-.689.154-.204.307-.791.999-.97 1.199-.18.203-.359.224-.666.072-.307-.152-1.298-.478-2.471-1.527-.913-.815-1.53-1.82-1.71-2.129-.18-.309-.018-.477.13-.63.132-.133.307-.359.459-.538.152-.18.204-.309.307-.513.102-.204.051-.385-.026-.538-.077-.154-.689-1.66-1.947-2.314-.251-.102-.501-.154-.75-.154-.204 0-.309.051-.459.204-.152.152-.513.513-.767 1.025s-.513 1.025-.513 1.537c0 .513.152 1.025.359 1.537.459.921 1.171 1.843 2.051 2.611.88.769 1.832 1.346 2.857 1.731.513.205 1.025.308 1.537.308.513 0 1.025-.102 1.537-.308.204-.084.767-.359 1.025-.615.256-.256.513-.513.513-1.025 0-.154-.102-.308-.152-.359z" />
                  </svg>
                  <span>Send details to WhatsApp</span>
                </a>
                <button
                  onClick={onClose}
                  className="w-full bg-[#0A192F]/10 hover:bg-[#0A192F]/20 dark:bg-slate-800 dark:hover:bg-slate-700 text-[#0A192F] dark:text-white font-bold py-3.5 rounded-full transition text-sm cursor-pointer"
                >
                  Return to Website
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>

    </div>
  );
};
