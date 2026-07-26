import axios from 'axios';
import React, { useEffect, useState, useContext, useMemo } from 'react';
import photo from '../../assets/imgi_12_hero_2.jpg';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BounceLoader } from 'react-spinners';
import { useQuery } from '@tanstack/react-query';
import { cartContext } from '../../context/CartContext';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
  FaShoppingBag,
  FaArrowRight,
  FaShieldAlt,
  FaTruck,
  FaUndo,
  FaCheckCircle,
  FaCube
} from 'react-icons/fa';
import { IoIosStar } from 'react-icons/io';

const FeaturedHero = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    className="text-center max-w-4xl mx-auto mb-20 sm:mb-28 px-4"
  >
    <span className="text-xs font-mono uppercase tracking-[0.3em] text-neutral-400 font-extrabold block mb-3">
      VELORA SIGNATURE ARCHIVE
    </span>
    <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-[#111111] leading-[1.05] my-4">
      Featured Collections
    </h1>
    <p className="text-base sm:text-lg text-neutral-600 font-light leading-relaxed max-w-2xl mx-auto mt-6">
      Discover handpicked pieces from our signature collection. Each design reflects our commitment to quality, comfort, and modern luxury.
    </p>
    <div className="w-16 h-0.5 bg-[#E8DCCF] mx-auto mt-10" />
  </motion.div>
);

const TrustStrip = () => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, staggerChildren: 0.1 }}
    className="my-24 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
  >
    {[
      { title: 'Premium Quality', desc: 'Curated architectural fabrics & finishings', icon: FaCube },
      { title: 'Fast Delivery', desc: 'Expedited 24h studio global dispatch', icon: FaTruck },
      { title: 'Secure Checkout', desc: 'Atelier 256-bit cryptographic gateways', icon: FaShieldAlt },
      { title: 'Easy Returns', desc: 'Complimentary 30-day exchange protocol', icon: FaUndo }
    ].map((item, index) => {
      const Icon = item.icon;
      return (
        <motion.div
          key={index}
          whileHover={{ y: -4, scale: 1.02 }}
          className="p-6 rounded-3xl bg-white/90 backdrop-blur-2xl border border-neutral-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex items-start gap-4 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-neutral-100 group-hover:bg-[#111111] text-neutral-800 group-hover:text-[#E8DCCF] transition-colors duration-300 flex items-center justify-center text-xl shrink-0">
            <Icon />
          </div>
          <div>
            <h4 className="text-sm font-black font-sans text-neutral-900 tracking-tight group-hover:text-black">
              ✓ {item.title}
            </h4>
            <p className="text-xs text-neutral-500 font-normal leading-relaxed mt-1">
              {item.desc}
            </p>
          </div>
        </motion.div>
      );
    })}
  </motion.div>
);

const LUXURY_TAGS = [
  "Premium Collection",
  "Limited Edition",
  "Exclusive Design",
  "Best Seller",
  "New Arrival"
];

const ProductShowcaseItem = ({ product, index, onAddToCart }) => {
  const isEven = index % 2 === 0;
  const shortDesc = product?.description
    ? `${product.description.substring(0, 220)}...`
    : "Crafted with impeccable attention to minimalist form, ergonomic durability, and architectural sophistication. Designed for modern living and uncompromising daily performance.";
  const simulatedOldPrice = product?.price ? Math.round(product.price * 1.25) : null;
  const tagText = LUXURY_TAGS[index % LUXURY_TAGS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center my-20 sm:my-32 ${
        isEven ? '' : 'lg:flex-row-reverse'
      }`}
    >
      <div className={`lg:col-span-7 relative group ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
        <div className="absolute -inset-4 bg-gradient-to-r from-neutral-300/40 via-neutral-200/30 to-neutral-100/20 rounded-[3rem] blur-2xl opacity-40 group-hover:opacity-80 transition-opacity duration-700 -z-10" />

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 6 + index, ease: "easeInOut" }}
          className="relative rounded-3xl overflow-hidden bg-white border border-neutral-200/80 shadow-2xl aspect-[4/3] sm:aspect-[16/11]"
        >
          <Link to={`/productDetails/${product._id}`} aria-label={`View ${product.title}`}>
            <img
              src={product.imageCover}
              alt={product.title}
              className="w-full h-full object-cover object-center transform group-hover:scale-108 transition-transform duration-1000 ease-out"
            />
          </Link>

          <div className="absolute top-5 left-5 z-20 flex flex-wrap gap-2 pointer-events-none">
            <span className="bg-[#111111]/90 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] border border-white/15 shadow-sm">
              {tagText}
            </span>
          </div>
        </motion.div>
      </div>

      <div className={`lg:col-span-5 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
        <div className="space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] font-extrabold text-neutral-400 block">
            {product.category?.name || "Archival Collection"}
          </span>

          <Link to={`/productDetails/${product._id}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight leading-[1.1] hover:text-neutral-600 transition-colors">
              {product.title}
            </h2>
          </Link>
        </div>

        <div className="flex items-center gap-3 py-1">
          <div className="flex items-center text-[#E8DCCF] text-sm gap-1">
            <IoIosStar />
            <span className="font-mono text-xs font-black text-neutral-900 ml-0.5">
              {product.ratingsAverage || "4.9"}
            </span>
          </div>
          <span className="text-neutral-300">|</span>
          <span className="text-xs font-mono text-neutral-500">
            ({product.ratingsQuantity || 184} verified studio reviews)
          </span>
        </div>

        <p className="text-base sm:text-lg text-neutral-600 font-normal leading-relaxed">
          {shortDesc}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <span className="bg-emerald-50 text-emerald-900 border border-emerald-200/80 font-mono text-xs font-bold px-3.5 py-1.5 rounded-full flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>In Stock</span>
          </span>
          <span className="bg-neutral-100 text-neutral-800 border border-neutral-200/80 font-mono text-xs font-bold px-3.5 py-1.5 rounded-full flex items-center gap-2">
            <FaTruck className="text-neutral-500 text-xs" />
            <span>Free Express Shipping</span>
          </span>
        </div>

        <div className="pt-2 border-t border-neutral-100">
          <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">
            Atelier Valuation
          </span>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl sm:text-4xl font-mono font-black text-neutral-900 tracking-tight">
              EGP {product.price?.toLocaleString()}
            </span>
            {simulatedOldPrice && (
              <span className="text-lg font-mono text-neutral-400 line-through font-normal">
                EGP {simulatedOldPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onAddToCart(product._id)}
            className="flex-1 py-4.5 px-8 rounded-full bg-[#111111] text-white hover:bg-neutral-800 font-mono text-xs font-black uppercase tracking-[0.2em] shadow-[0_12px_28px_rgba(0,0,0,0.22)] hover:shadow-[0_18px_38px_rgba(0,0,0,0.32)] transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <FaShoppingBag className="text-[#E8DCCF] text-sm" />
            <span>Add to Cart</span>
          </motion.button>

          <Link
            to={`/productDetails/${product._id}`}
            className="flex-1 py-4.5 px-8 rounded-full bg-white hover:bg-black text-neutral-800 hover:text-white border border-neutral-300 hover:border-black font-mono text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2.5 shadow-2xs text-center cursor-pointer group/btn"
          >
            <span>View Details</span>
            <FaArrowRight className="text-neutral-400 group-hover/btn:text-white transition-colors text-xs" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const FeaturedSkeleton = () => (
  <div className="space-y-24 my-12 animate-pulse">
    {[...Array(2)].map((_, idx) => (
      <div key={idx} className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
        <div className={`lg:col-span-7 ${idx % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="rounded-3xl bg-neutral-200/80 aspect-[4/3] sm:aspect-[16/11] w-full shadow-lg" />
        </div>
        <div className={`lg:col-span-5 space-y-6 ${idx % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="space-y-3">
            <div className="h-3 w-1/4 bg-neutral-200 rounded-full" />
            <div className="h-10 w-4/5 bg-neutral-300 rounded-2xl" />
          </div>
          <div className="space-y-2 pt-2">
            <div className="h-4 w-full bg-neutral-200 rounded-full" />
            <div className="h-4 w-5/6 bg-neutral-200 rounded-full" />
            <div className="h-4 w-2/3 bg-neutral-200 rounded-full" />
          </div>
          <div className="flex gap-3 pt-2">
            <div className="h-8 w-24 bg-neutral-200 rounded-full" />
            <div className="h-8 w-36 bg-neutral-200 rounded-full" />
          </div>
          <div className="h-10 w-1/2 bg-neutral-300 rounded-xl pt-4" />
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <div className="h-14 flex-1 bg-neutral-300/90 rounded-full" />
            <div className="h-14 flex-1 bg-neutral-200/80 rounded-full" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default function FeaturedProducts() {
  const { addProductToCart } = useContext(cartContext);
  const navigate = useNavigate();

  const getFeaturedProducts = () => {
    return axios.get('https://ecommerce.routemisr.com/api/v1/products');
  };

  const res = useQuery({
    queryKey: ['featuredProducts'],
    queryFn: getFeaturedProducts,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10
  });

  const products = res.data?.data.data;

  async function handleAddToCart(id) {
    const response = await addProductToCart(id);
    if (response) {
      toast.success('Added To Cart', { duration: 3000, position: 'top-right' });
    } else if (!response && !localStorage.getItem('token')) {
      navigate('/signin');
    } else {
      toast.error(navigate('signin'), { duration: 3000, position: 'top-right' });
    }
  }

  const featuredList = useMemo(() => {
    if (!products || !Array.isArray(products) || products.length === 0) return null;
    const items = [
      products[26] || products[0],
      products[25] || products[1],
      products[18] || products[2],
      products[12] || products[3]
    ].filter(Boolean);
    return Array.from(new Set(items));
  }, [products]);

  return (
    <section className="bg-[#FAFAFA] py-20 sm:py-32 relative overflow-hidden font-sans text-neutral-900">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-neutral-200/30 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-10 w-[600px] h-[600px] bg-neutral-300/20 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <FeaturedHero />

        {!featuredList ? (
          <div>
            <div className="flex justify-center items-center py-8">
              <div className="flex flex-col items-center gap-4">
                <BounceLoader color="#111111" size={42} />
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-extrabold">
                  Curating Featured Studio Archive...
                </span>
              </div>
            </div>
            <FeaturedSkeleton />
          </div>
        ) : (
          <div>
            {featuredList.slice(0, 2).map((product, idx) => (
              <ProductShowcaseItem
                key={product._id || idx}
                product={product}
                index={idx}
                onAddToCart={handleAddToCart}
              />
            ))}

            <TrustStrip />

            {featuredList.slice(2, 4).map((product, idx) => (
              <ProductShowcaseItem
                key={product._id || idx + 2}
                product={product}
                index={idx + 2}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}

        <div className="mt-32 pt-16 border-t border-neutral-200/80 text-center flex flex-col items-center justify-center">
          <p className="text-sm font-mono uppercase tracking-[0.2em] font-extrabold text-neutral-400 mb-4">
            End of Featured Portfolio
          </p>
          <Link
            to="/allProducts"
            className="px-10 py-5 rounded-full bg-[#111111] text-white hover:bg-neutral-800 font-mono text-xs font-black uppercase tracking-[0.22em] shadow-[0_15px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_22px_45px_rgba(0,0,0,0.3)] transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <span>Explore Complete Collection</span>
            <FaArrowRight className="text-[#E8DCCF]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
