import React, { useContext, useState } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MdEmail } from "react-icons/md";
import { FaLock, FaArrowRight, FaUserSecret } from "react-icons/fa";
import { authContext } from "../../context/AuthContext";
import { InputField, SocialLogin, NotificationCard } from "../signinAndSignupForm/AuthControls";

export default function SignInForm() {
  const { setuserToken, setIsSignUp } = useContext(authContext) || {};
  const navigate = useNavigate();

  const [submitted, setSubmitted] = useState(false);
  const [errMsg, setErrMsg] = useState(null);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  async function submit(values) {
    setLoading(true);
    setErrMsg(null);
    try {
      const res = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", values);
      if (res?.data?.token) {
        setSubmitted(true);
        setErrMsg(null);
        if (setuserToken) setuserToken(res.data.token);
        localStorage.setItem("token", res.data.token);

        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
    } catch (x) {
      setSubmitted(false);
      setErrMsg(x.response?.data?.message || x.message || "Invalid authentication credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const registrationFormik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: submit,
    validationSchema: yup.object().shape({
      email: yup.string().email("Please enter a valid email address").required("Email address is required"),
      password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
    }),
  });

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto py-2"
    >
      <div className="mb-8 text-left">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 font-extrabold block mb-1">
          VELORA CLIENT CONCIERGE
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif font-extrabold tracking-tight text-[#111111] leading-tight">
          Sign In to VELORA
        </h2>
        <p className="text-neutral-500 text-xs sm:text-sm mt-2 leading-relaxed font-light">
          Enter your member credentials to manage private wishlists, track active orders, and access exclusive collection unveils.
        </p>
      </div>

      <SocialLogin />

      <form onSubmit={registrationFormik.handleSubmit} className="space-y-4" noValidate>
        <AnimatePresence>
          {submitted && (
            <NotificationCard
              type="success"
              message="Authentication verified. Redirecting to showroom..."
              onClose={() => setSubmitted(false)}
            />
          )}
          {errMsg && (
            <NotificationCard
              type="error"
              message={errMsg}
              onClose={() => setErrMsg(null)}
            />
          )}
        </AnimatePresence>

        <InputField
          id="signin-email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="client@velora.com"
          icon={MdEmail}
          value={registrationFormik.values.email}
          onChange={registrationFormik.handleChange}
          onBlur={registrationFormik.handleBlur}
          error={registrationFormik.errors.email}
          touched={registrationFormik.touched.email}
        />

        <InputField
          id="signin-password"
          name="password"
          type="password"
          label="Password"
          placeholder="Enter your security token"
          icon={FaLock}
          value={registrationFormik.values.password}
          onChange={registrationFormik.handleChange}
          onBlur={registrationFormik.handleBlur}
          error={registrationFormik.errors.password}
          touched={registrationFormik.touched.password}
        />

        <div className="flex items-center justify-between py-2 text-xs font-semibold text-neutral-600">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-neutral-300 text-black focus:ring-black accent-black cursor-pointer"
            />
            <span>Remember computer</span>
          </label>
          <button
            type="button"
            onClick={() => alert("Password recovery protocols will dispatch an encrypted reset token to your registered email.")}
            className="font-mono text-[11px] uppercase tracking-wider font-extrabold text-neutral-800 hover:text-black hover:underline transition-all"
          >
            Forgot Password?
          </button>
        </div>

        <div className="space-y-3 pt-4">
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="w-full h-14 bg-[#111111] text-white rounded-2xl font-extrabold text-xs uppercase tracking-[0.15em] shadow-[0_10px_25px_rgba(0,0,0,0.15)] hover:bg-neutral-800 transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-70 disabled:pointer-events-none"
          >
            {loading ? (
              <span className="flex items-center gap-2 font-mono">
                <span className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                Validating Token...
              </span>
            ) : (
              <>
                <span>Access Account</span>
                <FaArrowRight className="text-[#E8DCCF] text-xs" />
              </>
            )}
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02, bg: "#f5f5f5" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/")}
            className="w-full h-13 bg-transparent hover:bg-neutral-100 text-neutral-800 border-2 border-neutral-300/80 rounded-2xl font-extrabold text-xs uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <FaUserSecret className="text-sm text-neutral-500" />
            <span>Continue as Guest</span>
          </motion.button>
        </div>
      </form>

      <div className="mt-8 pt-6 border-t border-neutral-200/80 text-center">
        <p className="text-xs text-neutral-500 font-medium">
          New to VELORA?{" "}
          <button
            type="button"
            onClick={() => {
              if (setIsSignUp) setIsSignUp(true);
            }}
            className="font-extrabold text-[#111111] hover:text-black underline tracking-tight transition-colors ml-1 cursor-pointer"
          >
            Create an Account
          </button>
        </p>
      </div>
    </motion.div>
  );
}
