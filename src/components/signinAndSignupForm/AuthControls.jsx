import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaApple, FaGoogle, FaEye, FaEyeSlash, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

export const NotificationCard = ({ type, message, onClose }) => {
  if (!message) return null;
  const isSuccess = type === "success";

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`p-4 rounded-2xl mb-6 border flex items-center justify-between shadow-xs ${
        isSuccess
          ? "bg-emerald-50/90 border-emerald-200/80 text-emerald-950"
          : "bg-red-50/90 border-red-200/80 text-red-950"
      }`}
      role="alert"
    >
      <div className="flex items-center gap-3">
        <span className={`text-lg shrink-0 ${isSuccess ? "text-emerald-600" : "text-red-600"}`}>
          {isSuccess ? <FaCheckCircle /> : <FaExclamationCircle />}
        </span>
        <p className="text-xs sm:text-sm font-extrabold tracking-tight">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-xs font-bold font-mono uppercase tracking-wider opacity-60 hover:opacity-100 cursor-pointer px-2"
        >
          Close
        </button>
      )}
    </motion.div>
  );
};

export const InputField = ({
  id,
  name,
  type = "text",
  label,
  icon: Icon,
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder,
  required = true,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;
  const hasError = Boolean(error && touched);

  return (
    <div className="mb-5 relative w-full">
      <div className="flex justify-between items-center mb-1.5 px-1">
        <label htmlFor={id || name} className="block text-[11px] font-mono tracking-widest uppercase font-extrabold text-neutral-600">
          {label || placeholder}
        </label>
        {required && <span className="text-[10px] font-mono text-neutral-400 font-semibold uppercase">Required</span>}
      </div>

      <div
        className={`relative flex items-center bg-neutral-50/90 hover:bg-white focus-within:bg-white rounded-2xl px-4 py-3 border.5 transition-all duration-300 shadow-2xs ${
          hasError
            ? "border-red-500 shadow-[0_0_0_4px_rgba(239,68,68,0.08)] bg-red-50/30"
            : "border-neutral-200 focus-within:border-black focus-within:shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
        }`}
      >
        {Icon && <Icon className={`text-base mr-3 transition-colors duration-200 shrink-0 ${hasError ? "text-red-500" : "text-neutral-400"}`} />}
        
        <input
          id={id || name}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className="w-full bg-transparent text-neutral-900 placeholder-neutral-400 font-medium text-sm outline-none tracking-tight"
          aria-invalid={hasError ? "true" : "false"}
          aria-describedby={hasError ? `${name}-error` : undefined}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="text-neutral-400 hover:text-black transition-colors px-2 text-sm focus:outline-none cursor-pointer"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>

      <AnimatePresence>
        {hasError && (
          <motion.div
            id={`${name}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="mt-1.5 px-2 flex items-center gap-1.5 text-red-600 text-xs font-bold"
          >
            <FaExclamationCircle className="text-[11px] shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const SocialLogin = () => {
  return (
    <div className="w-full mb-6">
      <div className="grid grid-cols-2 gap-3">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            alert("Apple Sign-In is configured for production iOS/macOS developer portals.");
          }}
          className="w-full py-3 px-4 bg-white hover:bg-neutral-50 border border-neutral-200/90 rounded-2xl text-xs font-extrabold text-neutral-900 shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <FaApple className="text-base text-black" />
          <span>Apple</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            alert("Google Sign-In ready for Firebase / OAuth credential bindings.");
          }}
          className="w-full py-3 px-4 bg-white hover:bg-neutral-50 border border-neutral-200/90 rounded-2xl text-xs font-extrabold text-neutral-900 shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <FaGoogle className="text-sm text-red-500" />
          <span>Google</span>
        </motion.button>
      </div>

      <div className="flex items-center my-6">
        <div className="flex-1 border-t border-neutral-200/70" />
        <span className="px-4 text-[10px] font-mono tracking-[0.2em] uppercase text-neutral-400 font-extrabold">
          Or Continue With Email
        </span>
        <div className="flex-1 border-t border-neutral-200/70" />
      </div>
    </div>
  );
};
