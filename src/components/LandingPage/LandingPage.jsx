import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaChevronDown,
  FaStar,
  FaShieldAlt,
  FaTruck,
  FaUndo,
  FaShoppingBag
} from "react-icons/fa";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const FloatingProductCard = ({ onShopNow }) => (
  <motion.div
    initial={{ opacity: 0, x: 70 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
    className="hidden lg:flex flex-col absolute right-8 xl:right-16 top-3/5 -translate-y-1/2 z-20 w-80 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.45)] p-5 text-left select-none pointer-events-auto"
  >
    <motion.div
      animate={{ y: [-10, 10, -10] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="relative h-70 rounded-2xl overflow-hidden bg-neutral-800/80 mb-4 shadow-inner group">
        <img
          src="https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80"
          alt="Premium Leather Jacket"
          className="w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-700 ease-out"
        />
        <span className="absolute top-3 left-3 px-3 py-1 bg-[#111111]/90 backdrop-blur-md text-white font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] rounded-full border border-white/15 shadow-sm">
          Exclusive Design
        </span>
      </div>

      <div className="space-y-2 px-1">
        <h4 className="font-serif font-bold text-white text-lg tracking-tight leading-snug">
          Premium Leather Jacket
        </h4>
        <div className="flex items-center justify-between py-1">
          <div className="flex items-center text-[#E8DCCF] text-sm gap-1">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-xs drop-shadow-[0_2px_8px_rgba(232,220,207,0.4)]" />
            ))}
            <span className="font-mono text-xs font-black text-white/90 ml-1.5">(4.9)</span>
          </div>
          <span className="font-mono text-2xl font-black text-white tracking-tight">
            $249
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          onClick={onShopNow}
          className="w-full mt-3 py-3.5 px-6 rounded-full bg-white text-black font-mono text-xs font-black uppercase tracking-[0.2em] hover:bg-neutral-200 shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer group/btn"
        >
          <span>Shop Now</span>
          <FaArrowRight className="text-xs group-hover/btn:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </motion.div>
  </motion.div>
);

const StatCard = ({ value, label, subtext }) => (
  <motion.div
    variants={itemVariants}
    whileHover={{ y: -5, scale: 1.02 }}
    className="bg-white p-7 rounded-3xl border border-neutral-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-300 flex flex-col justify-between"
  >
    <div>
      <span className="text-4xl lg:text-5xl font-mono font-black tracking-tight text-neutral-900 block">
        {value}
      </span>
      <span className="text-xs font-mono font-black uppercase tracking-[0.2em] text-neutral-400 mt-2 block">
        {label}
      </span>
    </div>
    {subtext && (
      <span className="text-[11px] font-mono text-neutral-500 font-semibold mt-4 flex items-center gap-2 pt-4 border-t border-neutral-100">
        <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
        {subtext}
      </span>
    )}
  </motion.div>
);

const CategoryCard = ({ title, subtitle, image, onClick }) => (
  <motion.div
    variants={itemVariants}
    whileHover={{ scale: 1.02, y: -4 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className="group relative h-80 sm:h-96 rounded-3xl overflow-hidden cursor-pointer bg-neutral-900 shadow-xl hover:shadow-2xl transition-all duration-700 border border-neutral-200/50"
  >
    <img
      src={image}
      alt={`${title} catalog showcase`}
      loading="lazy"
      className="w-full h-full object-cover object-center opacity-70 group-hover:scale-108 group-hover:opacity-85 transition-all duration-1000 ease-out"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-8 flex flex-col justify-end text-white" />
    <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
      <span className="text-xs font-mono tracking-[0.25em] uppercase text-neutral-300 font-extrabold mb-2 block">
        {subtitle}
      </span>
      <div className="flex items-center justify-between">
        <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-white group-hover:text-[#E8DCCF] transition-colors duration-300">
          {title}
        </h3>
        <span className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#111111] transition-all duration-300 transform group-hover:translate-x-1">
          <FaArrowRight className="text-sm" />
        </span>
      </div>
    </div>
  </motion.div>
);

export default function LandingPage() {
  const navigate = useNavigate();

  const scrollToCatalog = () => {
    const section = document.getElementById("ourProducts") || document.getElementById("featuredProducts");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/allProducts");
    }
  };

  return (
    <div className="font-sans text-neutral-900 overflow-x-hidden">
      <section
        aria-label="VELORA Showcase Hero"
        className="relative h-screen pt-10 w-full overflow-hidden flex flex-col items-center justify-center select-none sm:select-auto bg-[#111111]"
      >
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.08 }}
          transition={{ duration: 16, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=80"
            className="w-full h-full object-cover object-center"
          >
            <source
              src="https://videos.pexels.com/video-files/5709661/5709661-hd_1920_1080_24fps.mp4"
              type="video/mp4"
            />
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-to-display-products-42945-large.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>

        <div className="absolute inset-0 bg-black/55 pointer-events-none z-10" />

        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#E8DCCF]/5 rounded-full blur-[160px]" />
          <div className="absolute bottom-1/4 right-1/3 w-[600px] h-[600px] bg-white/5 rounded-full blur-[180px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_0.8px,transparent_0.8px)] bg-[size:48px_48px] opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-20 w-full max-w-5xl px-4 sm:px-6 lg:px-12 text-center flex flex-col items-center justify-center my-auto pointer-events-auto"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-[#E8DCCF] border border-[#E8DCCF]/30 text-[11px] font-mono tracking-[0.3em] uppercase font-bold mb-8 shadow-sm"
          >
            <span>International Fashion House</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8DCCF]" />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-6xl sm:text-8xl lg:text-9xl font-serif font-black tracking-tight text-white uppercase leading-[0.95] max-w-5xl drop-shadow-sm"
          >
            VELORA <br />
            <span className="text-3xl sm:text-5xl lg:text-6xl font-sans font-bold tracking-[0.25em] text-neutral-200 block mt-4">
              NEW COLLECTION 2026
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg lg:text-xl text-neutral-300 mt-8 font-light max-w-2xl mx-auto leading-relaxed tracking-wide drop-shadow-sm"
          >
            Designed for those who appreciate timeless elegance, premium craftsmanship, and effortless style.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 sm:gap-6 mt-10 sm:mt-14 w-full max-w-md sm:max-w-none mx-auto"
          >
            <motion.button
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/allProducts")}
              className="px-10 py-5 bg-[#111111] text-white font-mono text-xs sm:text-sm font-black uppercase tracking-[0.2em] rounded-full shadow-[0_15px_35px_rgba(0,0,0,0.6)] hover:bg-neutral-900 border border-[#E8DCCF]/20 hover:border-[#E8DCCF] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer group"
            >
              <FaShoppingBag className="text-[#E8DCCF]" />
              <span>Shop Collection</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04, y: -3, backgroundColor: "#ffffff", color: "#111111" }}
              whileTap={{ scale: 0.97 }}
              onClick={scrollToCatalog}
              className="px-10 py-5 bg-transparent text-white font-mono text-xs sm:text-sm font-black uppercase tracking-[0.2em] rounded-full border border-white/80 transition-all duration-300 flex items-center justify-center cursor-pointer shadow-lg"
            >
              New Arrivals
            </motion.button>
          </motion.div>
        </motion.div>

        <FloatingProductCard onShopNow={() => navigate("/allProducts")} />

      </section>

      <section className="bg-[#FAFAFA] py-24 sm:py-36 relative z-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="pb-16 border-b border-neutral-200/80 mb-24 grid grid-cols-1 sm:grid-cols-3 gap-8 text-neutral-800 font-mono text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-center">
            <div className="flex items-center justify-center gap-3">
              <FaTruck className="text-xl text-[#111111]" />
              <span>Worldwide Express Fulfillment</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <FaShieldAlt className="text-xl text-[#111111]" />
              <span>Verified Craftsmanship Guarantee</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <FaUndo className="text-xl text-[#111111]" />
              <span>Complimentary 30-Day Exchanges</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="my-28 max-w-4xl mx-auto text-center px-4"
          >
            <span className="text-[11px] font-mono uppercase tracking-[0.35em] text-[#111111] font-extrabold mb-4 block">
              ABOUT VELORA
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#111111] tracking-tight leading-snug sm:leading-tight">
              A Statement of Confidence, Individuality, &amp; Refined Taste.
            </h2>
            <div className="w-16 h-0.5 bg-[#E8DCCF] mx-auto my-8" />
            <p className="text-neutral-600 font-light text-base sm:text-xl leading-relaxed sm:leading-loose">
              At VELORA, fashion is more than clothing—it&apos;s a statement of confidence, individuality, and refined taste. Every collection is crafted with premium materials, modern silhouettes, and exceptional attention to detail, delivering timeless pieces designed to elevate everyday living.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-28"
          >
            <StatCard value="10K+" label="Loyal Curators" subtext="Global VIP Clientele" />
            <StatCard value="100%" label="Premium Textiles" subtext="Strict Quality Audits" />
            <StatCard value="24h" label="Express Fulfillment" subtext="Same-Day Dispatch" />
            <StatCard value="4.9★" label="Brand Experience" subtext="Excellence Rating" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-28"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-400 font-black block mb-2">
                  Curated Departments
                </span>
                <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-neutral-900 tracking-tight leading-tight">
                  Explore Signature Collections
                </h2>
              </div>
              <button
                onClick={() => navigate("/allProducts")}
                className="flex items-center gap-2.5 font-mono text-xs font-black uppercase tracking-[0.2em] text-neutral-800 hover:text-black hover:underline transition-all cursor-pointer group shrink-0"
              >
                <span>View full catalog</span>
                <FaArrowRight className="text-xs group-hover:translate-x-1.5 transition-transform text-[#111111]" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <CategoryCard
                title="Men's Fashion"
                subtitle="Architectural Tailoring"
                image="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80"
                onClick={() => navigate("/allProducts")}
              />
              <CategoryCard
                title="Women's Fashion"
                subtitle="Fluid Modern Silhouettes"
                image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
                onClick={() => navigate("/allProducts")}
              />
              <CategoryCard
                title="Electronics & Tech"
                subtitle="Precision Sonic Engineering"
                image="https://images.unsplash.com/photo-1526800544336-d04f0cbfd700?auto=format&fit=crop&w=800&q=80"
                onClick={() => navigate("/allProducts")}
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
