import React, { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPhone, FaClock, FaLocationDot, FaArrowRight, FaCheck, FaSpinner, FaInstagram, FaXTwitter, FaLinkedin, FaGlobe } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const SectionHeader = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    className="max-w-3xl mb-16 sm:mb-20"
  >
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200/90 text-neutral-800 text-xs font-mono font-bold uppercase tracking-[0.2em] mb-5 shadow-2xs">
      <span>VELORA Fashion Concierge</span>
    </div>
    <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-[#111111] leading-[1.05]">
      Connect With <br />
      <span className="font-light italic text-neutral-500">VELORA Fashion.</span>
    </h2>
    <p className="mt-6 text-neutral-600 text-sm sm:text-base lg:text-lg leading-relaxed font-light">
      Whether you require styling consultations, bespoke fabric specifications, or order advisory, our atelier team is dedicated to providing an effortless, world-class experience.
    </p>
  </motion.div>
);

const ContactInfoCard = ({ icon: Icon, title, value, subtext, tag }) => (
  <motion.div
    whileHover={{ y: -3, scale: 1.01 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className="p-6 sm:p-7 rounded-3xl bg-white/90 border border-neutral-200/80 shadow-xs hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-all duration-300 flex items-start gap-5 group"
  >
    <div className="w-12 h-12 rounded-2xl bg-[#111111] text-white flex items-center justify-center shrink-0 text-lg shadow-[0_8px_20px_rgba(0,0,0,0.15)] group-hover:rotate-6 transition-transform duration-300">
      <Icon className="text-[#E8DCCF]" />
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="text-xs font-mono font-bold text-neutral-400 tracking-wider uppercase">{title}</span>
        {tag && (
          <span className="px-2 py-0.5 rounded-md bg-neutral-100 text-[10px] font-mono font-extrabold uppercase text-neutral-700">
            {tag}
          </span>
        )}
      </div>
      <p className="text-base sm:text-lg font-bold text-neutral-900 tracking-tight truncate">{value}</p>
      {subtext && <p className="text-xs text-neutral-500 font-medium mt-1">{subtext}</p>}
    </div>
  </motion.div>
);

const ContactInput = ({ label, type = "text", placeholder, rows, value, onChange, required = true }) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputId = useId();
  
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className={`block text-xs font-mono uppercase tracking-[0.15em] font-bold transition-colors duration-200 ${
          isFocused ? "text-neutral-900" : "text-neutral-500"
        }`}
      >
        {label}
      </label>
      <div
        className={`relative bg-neutral-50/90 hover:bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
          isFocused
            ? "bg-white border-black shadow-[0_4px_25px_rgba(0,0,0,0.06)] ring-1 ring-black"
            : "border-neutral-200 hover:border-neutral-300"
        }`}
      >
        {rows ? (
          <textarea
            id={inputId}
            rows={rows}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            required={required}
            className="w-full bg-transparent px-4.5 py-3.5 outline-none text-neutral-900 text-sm font-medium placeholder-neutral-400 resize-none leading-relaxed"
          />
        ) : (
          <input
            id={inputId}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            required={required}
            className="w-full bg-transparent px-4.5 py-3.5 outline-none text-neutral-900 text-sm font-medium placeholder-neutral-400"
          />
        )}
      </div>
    </div>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", newsletter: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const checkboxId = useId();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
      setFormData({ name: "", email: "", subject: "", message: "", newsletter: false });
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white/95 backdrop-blur-2xl p-8 sm:p-10 lg:p-12 rounded-[2.5rem] border border-neutral-200/90 shadow-[0_30px_90px_rgba(0,0,0,0.1)] relative overflow-hidden"
    >
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-900" />

      <div className="mb-8">
        <h3 className="text-2xl font-extrabold text-neutral-900 tracking-tight">Send an Inquiry</h3>
        <p className="text-xs font-mono uppercase tracking-wider text-neutral-400 mt-1">Direct channel to Senior Atelier Advisory</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <ContactInput
            label="Full Name"
            placeholder="e.g. Julian Vance"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <ContactInput
            label="Email Address"
            type="email"
            placeholder="e.g. j.vance@studio.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        <ContactInput
          label="Advisory Subject"
          placeholder="e.g. Architectural Textiles & Order Fulfillment"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
        />

        <ContactInput
          label="Detailed Requisition"
          rows={4}
          placeholder="Specify your inquiry, catalog codes, or advisory timelines..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />

        <label htmlFor={checkboxId} className="flex items-center gap-3 cursor-pointer group select-none">
          <input
            id={checkboxId}
            type="checkbox"
            checked={formData.newsletter}
            onChange={(e) => setFormData({ ...formData, newsletter: e.target.checked })}
            className="w-5 h-5 rounded-lg border-2 border-neutral-300 text-black focus:ring-black accent-black cursor-pointer transition-all"
          />
          <span className="text-xs font-medium text-neutral-600 group-hover:text-neutral-900 transition-colors">
            Enroll in VIP Seasonal Textile Archive dispatches & private drops.
          </span>
        </label>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.button
              key="btn-send"
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.01, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-5 rounded-2xl bg-black hover:bg-neutral-800 text-white font-mono text-xs font-black uppercase tracking-[0.2em] shadow-[0_15px_35px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.3)] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <FaSpinner className="animate-spin text-[#E8DCCF] text-sm" />
                  <span>Transmitting Requisition...</span>
                </>
              ) : (
                <>
                  <span>Transmit Inquiry</span>
                  <FaArrowRight className="text-[#E8DCCF] text-xs" />
                </>
              )}
            </motion.button>
          ) : (
            <motion.div
              key="msg-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full py-4.5 rounded-2xl bg-emerald-950 text-emerald-300 border border-emerald-800 font-mono text-xs font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-3 shadow-md"
            >
              <div className="w-6 h-6 rounded-full bg-emerald-500 text-black flex items-center justify-center shrink-0 font-black text-[10px]">
                <FaCheck />
              </div>
              <span>Requisition Received by Atelier</span>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  );
};

const MapCard = () => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className="mt-20 sm:mt-28 relative rounded-[2.5rem] overflow-hidden border border-neutral-200/90 shadow-[0_35px_80px_rgba(0,0,0,0.08)] bg-white group"
  >
    <div className="w-full h-[480px] sm:h-[560px] filter grayscale-[15%] contrast-[102%] group-hover:grayscale-0 transition-all duration-700">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5258.467485744982!2d-3.692179082299897!3d40.4156664665233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42288472c293df%3A0xa921f67f134d1c1a!2z2LPZitix2YPZiNmE2Ygg2K_ZiSDYqNmK2YTYp9izINin2LHYqtmK2LM!5e0!3m2!1sar!2seg!4v1757182692323!5m2!1sar!2seg"
        width="100%"
        height="100%"
        allowFullScreen=""
        loading="lazy"
        title="VELORA Studio Location"
        className="w-full h-full border-0 pointer-events-auto"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>

    <div className="absolute bottom-6 left-6 right-6 sm:left-8 sm:bottom-8 sm:w-80 p-6 rounded-3xl bg-white/95 backdrop-blur-xl border border-neutral-200 shadow-[0_20px_50px_rgba(0,0,0,0.18)] pointer-events-auto transition-transform duration-500 transform group-hover:translate-x-1">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#111111] animate-pulse" />
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-500">VELORA Headquarters</span>
      </div>
      <h4 className="text-base font-extrabold text-neutral-900 tracking-tight">VELORA Fashion House</h4>
      <p className="text-xs text-neutral-600 mt-1 leading-relaxed">International Atelier Gallery. Available by prior digital appointment.</p>
    </div>
  </motion.div>
);

export default function Contactus() {
  return (
    <section aria-label="VELORA Concierge Touchpoint" className="relative py-24 sm:py-32 bg-gradient-to-b from-stone-50 via-neutral-50 to-white overflow-hidden font-sans select-none sm:select-auto">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-10 right-[10%] w-[500px] h-[500px] rounded-full bg-[#E8DCCF]/10 blur-[140px]" />
        <div className="absolute bottom-1/4 left-[5%] w-[600px] h-[600px] rounded-full bg-neutral-300/20 blur-[150px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-60" />
      </div>

      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <SectionHeader />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <ContactInfoCard
              icon={FaPhone}
              title="Phone"
              value="+20 XXX XXX XXXX"
              subtext="Direct line for customer support & styling"
              tag="Instant"
            />
            <ContactInfoCard
              icon={MdEmail}
              title="Email"
              value="hello@velora.com"
              subtext="Average response duration: under 2 hours"
              tag="24/7"
            />
            <ContactInfoCard
              icon={FaClock}
              title="Working Hours"
              value="Monday – Friday"
              subtext="9:00 AM – 6:00 PM"
            />
            <ContactInfoCard
              icon={FaLocationDot}
              title="Company"
              value="VELORA Fashion"
              subtext="International Fashion House & Studios"
            />

            <div className="pt-6 px-3 flex items-center justify-between border-t border-neutral-200/80">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-neutral-400">VELORA Network</span>
              <div className="flex items-center gap-3">
                {[FaInstagram, FaXTwitter, FaLinkedin, FaGlobe].map((SocialIcon, idx) => (
                  <motion.a
                    key={idx}
                    href="#"
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full bg-white border border-neutral-200/90 text-neutral-800 hover:text-white hover:bg-[#111111] hover:border-[#111111] flex items-center justify-center shadow-2xs transition-colors duration-300 cursor-pointer text-sm"
                    aria-label={`Visit VELORA social channel ${idx + 1}`}
                  >
                    <SocialIcon />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        <MapCard />
      </div>
    </section>
  );
}
