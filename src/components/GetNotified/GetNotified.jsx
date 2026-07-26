import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MdEmail } from 'react-icons/md';
import { FaCheck, FaArrowRight } from 'react-icons/fa';
import toast from 'react-hot-toast';

const trustBadges = [
  "No spam",
  "Early access",
  "Exclusive offers",
  "Unsubscribe anytime"
];

export default function GetNotified() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid member email address.", {
        duration: 2500,
        position: "top-right",
      });
      return;
    }
    setIsSubmitted(true);
    toast.success("Welcome to VELORA. Your membership archive access is active.", {
      duration: 3500,
      position: "top-right",
      style: {
        background: '#111111',
        color: '#FFFFFF',
        border: '1px solid #E8DCCF'
      }
    });
    setEmail("");
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#111111] py-32 sm:py-40 font-sans select-none sm:select-auto">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
          alt="VELORA Editorial Lifestyle"
          className="w-full h-full object-cover object-center scale-105 filter brightness-90 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/80" />
      </div>

      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden flex items-center justify-center">
        <div className="w-[550px] h-[550px] rounded-full bg-gradient-to-br from-[#E8DCCF]/20 via-white/10 to-transparent blur-[150px] opacity-75 animate-pulse" style={{ animationDuration: '9s' }} />
      </div>

      <div className="container relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-[740px] mx-auto p-8 sm:p-12 md:p-16 rounded-3xl sm:rounded-[2.5rem] backdrop-blur-2xl bg-white/10 border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.6)] text-center overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />

          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-[#E8DCCF] text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.25em] mb-8 shadow-sm"
          >
            <span>The VELORA Journal</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold tracking-tight text-white leading-[1.08] mb-6"
          >
            Join the World of <span className="text-white">VELORA</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            className="text-neutral-300 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-[600px] mx-auto mb-10"
          >
            Subscribe to receive exclusive access to new collections, limited-edition drops, styling inspiration, and private offers crafted for our community.
          </motion.p>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="w-full max-w-[580px] mx-auto mb-12" noValidate>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-3">
                <motion.div
                  initial={{ opacity: 0, x: -35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                  className={`relative flex-1 rounded-full transition-all duration-300 ${
                    isFocused ? "scale-[1.02] shadow-[0_0_35px_rgba(232,220,207,0.3)]" : "shadow-lg"
                  }`}
                >
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-neutral-400">
                    <MdEmail className="text-xl" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="Enter your email address"
                    className="w-full h-14 sm:h-15 pl-13 pr-6 rounded-full bg-white text-neutral-900 placeholder:text-neutral-400 font-medium text-sm sm:text-base border border-neutral-200 outline-none shadow-sm tracking-tight transition-all"
                  />
                </motion.div>

                <motion.button
                  initial={{ opacity: 0, x: 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                  type="submit"
                  className="h-14 sm:h-15 px-8 sm:px-9 rounded-full bg-[#111111] hover:bg-black text-white font-mono text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] border border-neutral-700/80 hover:border-[#E8DCCF] shadow-[0_12px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.7)] transition-all shrink-0 flex items-center justify-center gap-2.5 cursor-pointer group"
                >
                  <span>Subscribe</span>
                  <FaArrowRight className="text-[#E8DCCF] text-xs transition-transform duration-300 group-hover:translate-x-1.5" />
                </motion.button>
              </div>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="p-6 sm:p-8 rounded-3xl bg-white/15 backdrop-blur-xl border border-[#E8DCCF]/40 text-white mb-12 shadow-2xl max-w-lg mx-auto"
            >
              <div className="flex items-center justify-center gap-3 text-[#E8DCCF] font-serif font-bold text-lg mb-2">
                <span className="w-2 h-2 rounded-full bg-[#E8DCCF] animate-ping" />
                <span>Welcome to the Private Circle</span>
              </div>
              <p className="text-neutral-200 font-light text-sm mt-1 leading-relaxed">
                Your archival invitation has been dispatched. You are now registered to receive early collection unveils and member styling advisory.
              </p>
            </motion.div>
          )}

          <div className="pt-8 border-t border-white/15">
            <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-3 text-neutral-300 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
              {trustBadges.map((badge, idx) => (
                <motion.div
                  key={badge}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.7 + idx * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <span className="w-4 h-4 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-[#E8DCCF] text-[9px] shadow-2xs shrink-0">
                    <FaCheck />
                  </span>
                  <span>{badge}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
