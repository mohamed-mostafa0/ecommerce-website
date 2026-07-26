"use client";
import React, { useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FaShieldAlt, FaFeatherAlt, FaBolt, FaStar, FaArrowLeft } from "react-icons/fa";
import Register from "../SignUpForm/register";
import SignInForm from "../SingInForm/SignInForm";
import { authContext } from "../../context/AuthContext";

export default function SigninAndSignupForm() {
  const { isSignUp, setIsSignUp } = useContext(authContext) || { isSignUp: false, setIsSignUp: () => {} };

  return (
    <div className="min-h-screen mt-10 bg-gradient-to-br from-neutral-100 via-stone-50 to-neutral-200 text-neutral-900 flex flex-col lg:flex-row relative overflow-hidden font-sans select-none sm:select-auto">
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[65vw] h-[65vw] rounded-full bg-radial from-[#E8DCCF]/15 via-neutral-200/20 to-transparent blur-[120px] transition-all duration-1000" />
        <div className="absolute -bottom-[20%] right-[5%] w-[55vw] h-[55vw] rounded-full bg-radial from-neutral-300/30 via-stone-200/10 to-transparent blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] opacity-60" />
      </div>

      <div className="w-full lg:w-[56%] xl:w-[58%] p-6 sm:p-12 lg:p-16 flex flex-col justify-between relative z-10 lg:min-h-screen border-b lg:border-b-0 lg:border-r border-neutral-200/80 bg-white/40 backdrop-blur-md">
        <div className="flex items-center justify-between z-10">
          <Link to="/" className="group flex items-center gap-3 cursor-pointer">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="w-10 h-10 rounded-xl bg-[#111111] text-white flex items-center justify-center font-serif font-black text-xl shadow-[0_4px_15px_rgba(0,0,0,0.15)]"
            >
              V
            </motion.div>
            <div className="flex flex-col">
              <span className="text-lg font-serif font-extrabold tracking-[0.15em] text-[#111111] group-hover:text-neutral-600 transition-colors">
                VELORA
              </span>
              <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#E8DCCF] font-extrabold">
                Luxury Fashion
              </span>
            </div>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-neutral-600 hover:text-black uppercase px-4 py-2 rounded-full border border-neutral-300/90 hover:border-black bg-white/80 shadow-2xs hover:shadow-xs transition-all cursor-pointer font-bold"
          >
            <FaArrowLeft className="text-[10px]" />
            <span className="hidden sm:inline">Return to Showroom</span>
            <span className="sm:hidden">Exit</span>
          </Link>
        </div>

        <div className="my-10 lg:my-auto max-w-2xl">
          <AnimatePresence mode="wait">
            {!isSignUp ? (
              <motion.div
                key="editorial-signin"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200/90 text-neutral-800 text-xs font-mono font-bold uppercase tracking-widest mb-6 shadow-2xs">
                  <FaShieldAlt className="text-[#E8DCCF] text-xs shrink-0" />
                  <span>VELORA CLIENT TERMINAL</span>
                </div>
                <h1 className="text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-serif font-extrabold tracking-tight text-[#111111] leading-[1.05]">
                  Timeless Style <br />
                  <span className="font-light italic text-neutral-500">For Modern Living.</span>
                </h1>
                <p className="mt-6 text-neutral-600 text-sm sm:text-base leading-relaxed font-light max-w-xl">
                  Step inside our refined fashion house. Designed exclusively for connoisseurs of timeless elegance, luxury apparel, and effortless tailoring.
                </p>

                <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div className="p-4.5 rounded-2xl bg-white/90 border border-neutral-200/90 shadow-sm backdrop-blur-md">
                    <span className="block text-2xl font-extrabold text-neutral-900 tracking-tight">10.4k+</span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mt-1 block font-bold">
                      Active Members
                    </span>
                  </div>
                  <div className="p-4.5 rounded-2xl bg-white/90 border border-neutral-200/90 shadow-sm backdrop-blur-md">
                    <span className="flex items-center gap-1 text-2xl font-extrabold text-[#111111] tracking-tight">
                      4.9 <FaStar className="text-sm text-[#E8DCCF] ml-0.5" />
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mt-1 block font-bold">
                      VELORA Rating
                    </span>
                  </div>
                  <div className="p-4.5 rounded-2xl bg-white/90 border border-neutral-200/90 shadow-sm backdrop-blur-md col-span-2 sm:col-span-1">
                    <span className="block text-2xl font-extrabold text-neutral-900 tracking-tight">AW '26</span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 mt-1 block font-bold">
                      Current Archive
                    </span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="editorial-signup"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8DCCF]/20 border border-[#E8DCCF]/50 text-[#111111] text-xs font-mono font-bold uppercase tracking-widest mb-6 shadow-2xs">
                  <FaFeatherAlt className="text-[#E8DCCF] text-xs shrink-0" />
                  <span>VELORA MEMBERSHIP ACCESS</span>
                </div>
                <h1 className="text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-serif font-extrabold tracking-tight text-[#111111] leading-[1.05]">
                  Luxury Fashion <br />
                  <span className="font-light italic text-neutral-500">Starts Here.</span>
                </h1>
                <p className="mt-6 text-neutral-600 text-sm sm:text-base leading-relaxed font-light max-w-xl">
                  Apply for digital membership to unlock expedited worldwide fulfillment, priority access to seasonal collection reveals, and dedicated styling advisory.
                </p>

                <div className="mt-10 space-y-3">
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/90 border border-neutral-200/90 shadow-xs backdrop-blur-md">
                    <div className="w-9 h-9 rounded-xl bg-[#111111] text-[#E8DCCF] flex items-center justify-center shrink-0 shadow-xs">
                      <FaBolt className="text-sm" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900 tracking-wide uppercase font-mono">Priority 24h Dispatch</h4>
                      <p className="text-xs text-neutral-500 font-medium mt-0.5">Complimentary atelier shipping on member orders.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/90 border border-neutral-200/90 shadow-xs backdrop-blur-md">
                    <div className="w-9 h-9 rounded-xl bg-[#111111] text-[#E8DCCF] flex items-center justify-center shrink-0 shadow-xs">
                      <FaShieldAlt className="text-sm" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900 tracking-wide uppercase font-mono">Verified VELORA Authenticity</h4>
                      <p className="text-xs text-neutral-500 font-medium mt-0.5">Direct provenance verification backed by digital certification.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="pt-6 border-t border-neutral-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono text-neutral-500 uppercase tracking-widest">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-lg bg-white border border-neutral-200/90 text-neutral-700 font-bold shadow-2xs">Men's Fashion</span>
            <span className="px-3 py-1 rounded-lg bg-white border border-neutral-200/90 text-neutral-700 font-bold shadow-2xs">Women's Tailoring</span>
            <span className="px-3 py-1 rounded-lg bg-white border border-neutral-200/90 text-neutral-700 font-bold shadow-2xs">Exclusive Accessories</span>
          </div>
          <p className="font-semibold text-neutral-400">© 2026 VELORA Fashion House. All Rights Reserved.</p>
        </div>
      </div>

      <div className="w-full lg:w-[44%] xl:w-[42%] flex items-center justify-center p-4 sm:p-8 lg:p-12 z-10 bg-gradient-to-t from-neutral-200 via-neutral-100/50 to-transparent lg:bg-none">
        <motion.div
          layout
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-xl bg-white/95 text-neutral-900 backdrop-blur-2xl rounded-3xl sm:rounded-[2rem] p-6 sm:p-10 lg:p-11 border border-neutral-200/90 shadow-[0_25px_70px_rgba(0,0,0,0.12)] relative my-auto overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-neutral-900/10 to-transparent" />
          
          <AnimatePresence mode="wait">
            {!isSignUp ? (
              <motion.div
                key="form-signin-container"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <SignInForm />
              </motion.div>
            ) : (
              <motion.div
                key="form-signup-container"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <Register isSignUp={isSignUp} setIsSignUp={setIsSignUp} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

