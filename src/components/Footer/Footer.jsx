import React, { useState, useId } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPhone,
  FaClock,
  FaEnvelope,
  FaArrowRight,
  FaCheck,
  FaSpinner,
  FaCcVisa,
  FaCcMastercard,
  FaApplePay,
  FaGooglePay,
  FaCcPaypal,
  FaLocationDot,
} from "react-icons/fa6";

import { FaTelegramPlane } from "react-icons/fa";

const FooterBrand = () => (
  <div className="flex flex-col space-y-5 max-w-sm">
    <Link to="/" className="group flex items-center gap-3 w-fit cursor-pointer">
      <motion.div
        whileHover={{ rotate: 180 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="w-11 h-11 rounded-2xl bg-white text-black flex items-center justify-center font-serif font-black text-2xl shadow-[0_0_25px_rgba(255,255,255,0.18)] shrink-0"
      >
        V
      </motion.div>
      <div className="flex flex-col">
        <span className="text-xl font-serif font-extrabold tracking-[0.2em] text-white group-hover:text-[#E8DCCF] transition-colors">
          VELORA
        </span>
        <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#E8DCCF] font-extrabold">
          Luxury Fashion
        </span>
      </div>
    </Link>
    <p className="text-xs font-mono uppercase tracking-widest text-[#E8DCCF] font-bold">
      Timeless Elegance & Modern Style
    </p>
    <p className="text-sm text-neutral-400 leading-relaxed font-light">
      Timeless elegance for modern living. Crafted with uncompromising attention to material, comfort, and sophisticated tailoring. Every garment and accessory in our collection is evaluated for enduring craftsmanship and timeless clarity.
    </p>
  </div>
);

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const inputId = useId();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 6000);
    }, 1000);
  };

  return (
    <div className="p-7 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl relative overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
      <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-[#E8DCCF]/10 blur-[60px] pointer-events-none" />
      
      <span className="text-[10px] font-mono font-black uppercase tracking-[0.25em] text-[#E8DCCF] block mb-2">
        VELORA Private Archive
      </span>
      <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-white tracking-tight">
        The VELORA Journal
      </h3>
      <p className="text-xs text-neutral-400 mt-2 mb-6 leading-relaxed max-w-md font-light">
        Receive exclusive invitations to seasonal collection unveilings, limited luxury tailoring drops, and member-only curations.
      </p>

      <form onSubmit={handleSubscribe} className="space-y-3">
        <div className="relative flex items-center">
          <label htmlFor={inputId} className="sr-only">Enter email address for newsletter subscription</label>
          <input
            id={inputId}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting || isSubscribed}
            placeholder="Enter your confidential email..."
            className="w-full h-13 bg-neutral-900/90 text-white placeholder-neutral-500 text-xs font-medium px-4 py-3 rounded-2xl border border-white/10 outline-none focus:border-white focus:ring-1 focus:ring-white transition-all pr-36"
          />
          <div className="absolute right-1.5 top-1.5 bottom-1.5">
            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.button
                  key="btn-submit"
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="h-full px-5 rounded-xl bg-white hover:bg-neutral-200 text-black font-mono text-[11px] font-extrabold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all disabled:opacity-70"
                >
                  {isSubmitting ? <FaSpinner className="animate-spin text-sm" /> : <span>Enroll</span>}
                </motion.button>
              ) : (
                <motion.div
                  key="btn-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="h-full px-4 rounded-xl bg-emerald-500 text-black font-mono text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md"
                >
                  <FaCheck className="text-xs" />
                  <span>Enrolled</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest">
          Zero marketing spam. Cancel advisory authorization anytime.
        </p>
      </form>
    </div>
  );
};

const ContactCard = ({ icon: Icon, label, value, subtext }) => (
  <motion.div
    whileHover={{ x: 3 }}
    className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/20 transition-all duration-300 flex items-start gap-3.5"
  >
    <div className="w-9 h-9 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0 text-sm">
      <Icon className="text-[#E8DCCF]" />
    </div>
    <div className="min-w-0 flex-1">
      <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest font-bold">
        {label}
      </span>
      <p className="text-xs font-bold text-white tracking-tight mt-0.5 truncate">{value}</p>
      {subtext && <p className="text-[10px] text-neutral-400 mt-0.5">{subtext}</p>}
    </div>
  </motion.div>
);

const FooterLinks = () => {
  const sections = [
    {
      title: "Showroom Archives",
      links: [
        { name: "Home Gallery", path: "/" },
        { name: "Full Collections", path: "/allProducts" },
        { name: "Season AW '26 Drops", path: "/allProducts" },
        { name: "Featured Campaign", path: "/allProducts#ourProducts" },
      ],
    },
    {
      title: "Client Advisory",
      links: [
        { name: "Showroom Bag", path: "/cart" },
        { name: "Wishlist Archive", path: "/wishlist" },
        { name: "Direct Concierge", path: "/contactus" },
        { name: "Member Terminal", path: "/signin" },
      ],
    },
    {
      title: "Governance",
      links: [
        { name: "Privacy Architecture", path: "#" },
        { name: "Terms of Engagement", path: "#" },
        { name: "Logistical Protocol", path: "#" },
        { name: "Cookie Authorization", path: "#" },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-12">
      {sections.map((section, idx) => (
        <div key={idx} className="space-y-4">
          <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-white">
            {section.title}
          </h4>
          <ul className="space-y-3">
            {section.links.map((link, linkIdx) => (
              <li key={linkIdx}>
                <Link
                  to={link.path}
                  className="text-xs text-neutral-400 hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group/link"
                >
                  <span className="group-hover/link:translate-x-1 transition-transform duration-200">{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

const SocialLinks = () => {
  const socials = [
    { icon: FaFacebookF, label: "Facebook Archive", url: "#" },
    { icon: FaTwitter, label: "X Twitter Feed", url: "#" },
    { icon: FaInstagram, label: "Instagram Gallery", url: "#" },
    { icon: FaTelegramPlane, label: "Telegram Concierge", url: "#" },
  ];

  return (
    <div className="flex items-center gap-3">
      {socials.map((social, idx) => {
        const Icon = social.icon;
        return (
          <motion.a
            key={idx}
            href={social.url}
            whileHover={{ scale: 1.15, y: -3 }}
            whileTap={{ scale: 0.94 }}
            className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/10 text-neutral-300 hover:text-white hover:bg-white/15 hover:border-white/40 flex items-center justify-center shadow-lg transition-colors duration-300 cursor-pointer text-base"
            aria-label={social.label}
          >
            <Icon />
          </motion.a>
        );
      })}
    </div>
  );
};

const PaymentMethods = () => {
  const payments = [
    { name: "Visa", icon: FaCcVisa, color: "text-blue-400" },
    { name: "Mastercard", icon: FaCcMastercard, color: "text-orange-400" },
    { name: "Apple Pay", icon: FaApplePay, color: "text-white" },
    { name: "Google Pay", icon: FaGooglePay, color: "text-neutral-200" },
    { name: "PayPal", icon: FaCcPaypal, color: "text-blue-300" },
  ];

  return (
    <div className="space-y-3">
      <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400 font-bold block">
        Verified Atelier Transactions
      </span>
      <div className="flex flex-wrap items-center gap-2.5">
        {payments.map((pm, idx) => {
          const Icon = pm.icon;
          return (
            <div
              key={idx}
              className="px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/30 transition-all flex items-center gap-2 text-xs font-mono tracking-wider font-semibold text-neutral-200 select-none shadow-sm"
              title={`Protected payment via ${pm.name}`}
            >
              <Icon className={`text-lg ${pm.color}`} />
              <span>{pm.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const FooterBottom = () => (
  <div className="pt-8 mt-16 sm:mt-20 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-400 font-mono uppercase tracking-widest">
    <div className="flex items-center gap-2.5">
      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
      <span className="font-bold text-neutral-300">VELORA Systems Normal</span>
      <span className="text-neutral-600">|</span>
      <span className="text-[11px]">International Galleries</span>
    </div>
    <p className="text-center sm:text-right font-normal">
      © 2026 VELORA Fashion House. All Rights Reserved.
    </p>
  </div>
);

export default function Footer() {
  return (
    <footer
      aria-label="VELORA Luxury Fashion Architectural Footer"
      className="relative bg-[#0d0d0e] text-white pt-20 pb-12 overflow-hidden border-t border-neutral-800/90 font-sans select-none sm:select-auto"
    >
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-neutral-800/20 blur-[160px]" />
        <div className="absolute bottom-0 right-10 w-[450px] h-[450px] rounded-full bg-[#E8DCCF]/5 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] opacity-50" />
      </div>

      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pb-14 border-b border-neutral-800/80 items-start">
          <div className="lg:col-span-5 space-y-8">
            <FooterBrand />
            <SocialLinks />
          </div>

          <div className="lg:col-span-7 w-full">
            <Newsletter />
          </div>
        </div>

        <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <FooterLinks />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-white block mb-2">
                Direct Telemetry
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <ContactCard
                  icon={FaPhone}
                  label="Concierge Desk"
                  value="+20 XXX XXX XXXX"
                  subtext="Direct priority advisory"
                />
                <ContactCard
                  icon={FaEnvelope}
                  label="Correspondence"
                  value="hello@velora.com"
                  subtext="24/7 Digital Desk"
                />
                <ContactCard
                  icon={FaLocationDot}
                  label="Headquarters"
                  value="VELORA Fashion"
                  subtext="International Studio"
                />
                <ContactCard
                  icon={FaClock}
                  label="Advisory Hours"
                  value="9 AM — 6 PM"
                  subtext="Monday – Friday"
                />
              </div>
            </div>

            <PaymentMethods />
          </div>
        </div>

        <FooterBottom />
      </div>
    </footer>
  );
}
