import React, { useContext, useState } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { MdEmail } from "react-icons/md";
import { FaLock, FaPhoneAlt, FaUser, FaArrowRight } from "react-icons/fa";
import { authContext } from "../../context/AuthContext";
import { InputField, SocialLogin, NotificationCard } from "../signinAndSignupForm/AuthControls";

export default function SignUpForm({ isSignUp, setIsSignUp: propsSetIsSignUp }) {
  const authCtx = useContext(authContext) || {};
  const setIsSignUp = propsSetIsSignUp || authCtx.setIsSignUp;

  const [submitted, setSubmitted] = useState(false);
  const [errMsg, setErrMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit(values) {
    setLoading(true);
    setErrMsg(null);
    try {
      await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", values);
      setSubmitted(true);
      setErrMsg(null);

      setTimeout(() => {
        if (setIsSignUp) setIsSignUp(false);
      }, 1500);
    } catch (x) {
      setSubmitted(false);
      setErrMsg(x.response?.data?.message || x.message || "Unable to register membership at this time. Please check your inputs.");
    } finally {
      setLoading(false);
    }
  }

  const registrationFormik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "",
    },
    onSubmit: submit,
    validationSchema: yup.object().shape({
      name: yup.string().min(3, "Name must contain at least 3 characters").max(30, "Name must not exceed 30 characters").required("Full name is required"),
      email: yup.string().email("Please enter a valid email address").required("Email address is required"),
      password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
      phone: yup.string().matches(/^01[0125][0-9]{8}$/, "Please input a valid Egyptian mobile number").required("Mobile phone number is required"),
      rePassword: yup.string().oneOf([yup.ref("password")], "Confirmation password must match password").required("Please confirm your password"),
    }),
  });

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto py-2"
    >
      <div className="mb-8 text-left">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 font-extrabold block mb-1">
          VELORA MEMBERSHIP APPLICATION
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif font-extrabold tracking-tight text-[#111111] leading-tight">
          Create VELORA Account
        </h2>
        <p className="text-neutral-500 text-xs sm:text-sm mt-2 leading-relaxed font-light">
          Join an exclusive community of luxury fashion connoisseurs. Experience expedited atelier fulfillment, dedicated advisory, and season previews.
        </p>
      </div>

      <SocialLogin />

      <form onSubmit={registrationFormik.handleSubmit} className="space-y-4" noValidate>
        <AnimatePresence>
          {submitted && (
            <NotificationCard
              type="success"
              message="Account created successfully! Switching to sign-in terminal..."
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
          id="signup-name"
          name="name"
          type="text"
          label="Full Legal / Studio Name"
          placeholder="e.g., Julian Vance"
          icon={FaUser}
          value={registrationFormik.values.name}
          onChange={registrationFormik.handleChange}
          onBlur={registrationFormik.handleBlur}
          error={registrationFormik.errors.name}
          touched={registrationFormik.touched.name}
        />

        <InputField
          id="signup-email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="vance@velora.com"
          icon={MdEmail}
          value={registrationFormik.values.email}
          onChange={registrationFormik.handleChange}
          onBlur={registrationFormik.handleBlur}
          error={registrationFormik.errors.email}
          touched={registrationFormik.touched.email}
        />

        <InputField
          id="signup-phone"
          name="phone"
          type="tel"
          label="Mobile Contact (Egypt)"
          placeholder="010XXXXXXXX"
          icon={FaPhoneAlt}
          value={registrationFormik.values.phone}
          onChange={registrationFormik.handleChange}
          onBlur={registrationFormik.handleBlur}
          error={registrationFormik.errors.phone}
          touched={registrationFormik.touched.phone}
        />

        <InputField
          id="signup-password"
          name="password"
          type="password"
          label="Security Password"
          placeholder="Minimum 6 characters"
          icon={FaLock}
          value={registrationFormik.values.password}
          onChange={registrationFormik.handleChange}
          onBlur={registrationFormik.handleBlur}
          error={registrationFormik.errors.password}
          touched={registrationFormik.touched.password}
        />

        <InputField
          id="signup-repassword"
          name="rePassword"
          type="password"
          label="Confirm Security Password"
          placeholder="Re-type your security token"
          icon={FaLock}
          value={registrationFormik.values.rePassword}
          onChange={registrationFormik.handleChange}
          onBlur={registrationFormik.handleBlur}
          error={registrationFormik.errors.rePassword}
          touched={registrationFormik.touched.rePassword}
        />

        <div className="pt-3">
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
                Registering Profile...
              </span>
            ) : (
              <>
                <span>Create Account</span>
                <FaArrowRight className="text-[#E8DCCF] text-xs" />
              </>
            )}
          </motion.button>
        </div>
      </form>

      <div className="mt-8 pt-6 border-t border-neutral-200/80 text-center">
        <p className="text-xs text-neutral-500 font-medium">
          Already an authorized member?{" "}
          <button
            type="button"
            onClick={() => {
              if (setIsSignUp) setIsSignUp(false);
            }}
            className="font-extrabold text-[#111111] hover:text-black underline tracking-tight transition-colors ml-1 cursor-pointer"
          >
            Sign In to VELORA
          </button>
        </p>
      </div>
    </motion.div>
  );
}
