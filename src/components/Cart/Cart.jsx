import axios from 'axios';
import React, { useContext, useEffect, useState, useMemo } from 'react';
import { cartContext } from '../../context/CartContext';
import { wishlistContext } from '../../context/WishlistContext';
import { BounceLoader } from 'react-spinners';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FaShoppingBag,
  FaTrash,
  FaMinus,
  FaPlus,
  FaArrowRight,
  FaShieldAlt,
  FaTruck,
  FaLock,
  FaHeart,
  FaTag,
  FaCheckCircle,
  FaBoxOpen
} from 'react-icons/fa';
import { IoIosStar } from 'react-icons/io';

const StatCard = ({ icon: Icon, label, value, sub }) => (
  <motion.div
    whileHover={{ y: -3 }}
    transition={{ duration: 0.25 }}
    className="p-6 rounded-3xl bg-white border border-neutral-200/80 shadow-sm hover:shadow-[0_15px_35px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col justify-between"
  >
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-mono uppercase tracking-[0.18em] font-extrabold text-neutral-400">{label}</span>
      {Icon && <Icon className="text-lg text-neutral-400" />}
    </div>
    <div className="mt-3">
      <p className="text-2xl sm:text-3xl font-extrabold font-mono text-neutral-900 tracking-tight">{value}</p>
      {sub && <span className="text-xs font-mono text-neutral-500 block mt-1">{sub}</span>}
    </div>
  </motion.div>
);

const CartHero = ({ totalItems, subtotal }) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    className="mb-12"
  >
    <div className="flex items-center gap-3 mb-4">
      <span className="w-10 h-10 rounded-2xl bg-[#111111] text-[#E8DCCF] flex items-center justify-center text-lg shadow-md">
        <FaShoppingBag />
      </span>
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold tracking-tight text-[#111111] leading-[1.06]">
        Shopping Bag
      </h1>
    </div>
    <p className="text-base sm:text-lg text-neutral-600 font-light leading-relaxed max-w-xl mb-10">
      Review your selected luxury pieces and timeless attire before proceeding to secure VELORA atelier checkout.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard icon={FaBoxOpen} label="Curated Items" value={`${totalItems} Pieces`} sub="Ready for Dispatch" />
      <StatCard icon={FaTag} label="Subtotal Valuation" value={`EGP ${subtotal?.toLocaleString() || 0}`} sub="Excluding Applicable Tax" />
      <StatCard icon={FaTruck} label="Estimated Delivery" value="2-3 Working Days" sub="Complimentary Studio Express" />
      <StatCard icon={FaLock} label="Total Acquisition" value={`EGP ${subtotal?.toLocaleString() || 0}`} sub="Guaranteed Atelier Rates" />
    </div>
  </motion.div>
);

const FreeShippingBar = ({ subtotal = 0 }) => {
  const threshold = 3500;
  const isEligible = subtotal >= threshold;
  const remaining = Math.max(0, threshold - subtotal);
  const percent = Math.min(100, (subtotal / threshold) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-5 sm:p-6 rounded-3xl bg-white border border-neutral-200/80 shadow-sm mb-6 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between gap-3 text-xs sm:text-sm font-mono font-bold">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-neutral-800">
            {isEligible
              ? "✨ Congratulations! Your order qualifies for FREE atelier express shipping!"
              : `You're only EGP ${remaining.toLocaleString()} away from FREE express shipping!`}
          </span>
        </div>
        <span className="text-neutral-400 font-normal">{Math.round(percent)}%</span>
      </div>

      <div className="w-full h-3.5 rounded-full bg-neutral-100 overflow-hidden p-0.5 border border-neutral-200/60">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-[#111111] via-neutral-700 to-[#E8DCCF] shadow-xs"
        />
      </div>
    </motion.div>
  );
};

const CartItemCard = ({ item, onUpdateQty, onDelete }) => {
  const [isRemoving, setIsRemoving] = useState(false);
  const product = item?.product || {};

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsRemoving(true);
    onDelete(product._id);
  };

  const itemSubtotal = (item.price || 0) * (item.count || 1);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`p-5 sm:p-6 rounded-3xl bg-white border border-neutral-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 relative group ${
        isRemoving ? "opacity-40 pointer-events-none" : ""
      }`}
    >
      <div className="flex items-center gap-5 min-w-0 flex-1">
        <Link
          to={`/productDetails/${product._id}`}
          className="w-28 h-32 sm:w-36 sm:h-40 rounded-2xl overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200 relative group-hover:border-neutral-300 transition-colors"
        >
          <img
            src={product.imageCover}
            alt={product.title}
            className="w-full h-full object-cover object-center transform group-hover:scale-108 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </Link>

        <div className="flex flex-col justify-between py-1 min-w-0 flex-1 space-y-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] font-extrabold text-neutral-400 block mb-1">
              {product.category?.name || "Archival Curation"}
            </span>
            <Link to={`/productDetails/${product._id}`}>
              <h3 className="text-xl sm:text-[22px] font-extrabold text-neutral-900 group-hover:text-neutral-600 transition-colors leading-tight truncate">
                {product.title}
              </h3>
            </Link>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <span className="bg-emerald-50 text-emerald-900 border border-emerald-200/80 font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full flex items-center gap-1.5 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              <span>In Stock</span>
            </span>
            <span className="text-xs font-mono text-neutral-400">|</span>
            <span className="text-xs font-mono text-neutral-500">Expedited 2-4 Days</span>
          </div>

          <p className="text-[22px] sm:text-[26px] font-black font-mono text-neutral-900 tracking-tight pt-1">
            EGP {item.price?.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between md:flex-col md:items-end md:justify-between gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-neutral-100 shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-neutral-50 rounded-full border border-neutral-200 p-1.5 flex items-center justify-between w-36 shadow-2xs">
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={() => onUpdateQty(product._id, item.count - 1)}
              disabled={item.count <= 1}
              className="w-8 h-8 rounded-full bg-white hover:bg-neutral-200 text-neutral-800 flex items-center justify-center transition-colors shadow-2xs disabled:opacity-35 cursor-pointer"
              aria-label="Decrease quantity"
            >
              <FaMinus className="text-[10px]" />
            </motion.button>

            <motion.span
              key={item.count}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="font-mono text-sm font-black text-neutral-900"
            >
              {item.count}
            </motion.span>

            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={() => onUpdateQty(product._id, item.count + 1)}
              disabled={item.count >= 50}
              className="w-8 h-8 rounded-full bg-white hover:bg-neutral-200 text-neutral-800 flex items-center justify-center transition-colors shadow-2xs disabled:opacity-35 cursor-pointer"
              aria-label="Increase quantity"
            >
              <FaPlus className="text-[10px]" />
            </motion.button>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.15, rotate: 12 }}
            whileTap={{ scale: 0.85 }}
            onClick={handleDelete}
            className="w-11 h-11 rounded-full bg-white border border-neutral-200 shadow-sm hover:bg-red-500 hover:text-white hover:border-red-500 text-neutral-700 flex items-center justify-center transition-colors duration-200 cursor-pointer"
            aria-label="Remove item from cart"
          >
            <FaTrash className="text-sm" />
          </motion.button>
        </div>

        <div className="text-right">
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-extrabold block">
            Item Valuation
          </span>
          <span className="text-lg font-bold font-mono text-neutral-900 tracking-tight">
            EGP {itemSubtotal.toLocaleString()}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const OrderSummaryCard = ({ subtotal = 0, onCheckout }) => {
  const [promoCode, setPromoCode] = useState("");
  const shipping = subtotal >= 3500 ? 0 : 250;
  const total = subtotal > 0 ? subtotal + shipping : 0;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim()) {
      toast.success("Promo code registered for Atelier fulfillment", { duration: 3000, position: "top-right" });
      setPromoCode("");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 25 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="p-6 sm:p-8 rounded-3xl bg-white/90 backdrop-blur-2xl border border-neutral-200/90 shadow-[0_20px_60px_rgba(0,0,0,0.06)] sticky top-28 space-y-6"
    >
      <h2 className="text-2xl font-serif font-extrabold tracking-tight text-[#111111] pb-4 border-b border-neutral-100">
        Order Summary
      </h2>

      <form onSubmit={handleApplyPromo} className="space-y-2">
        <label htmlFor="promo" className="text-xs font-mono uppercase tracking-widest text-neutral-500 font-bold block">
          VELORA Promo Code
        </label>
        <div className="flex items-center gap-2 bg-neutral-50 border border-neutral-200 rounded-2xl p-1.5 focus-within:border-black transition-colors">
          <input
            id="promo"
            type="text"
            placeholder="e.g. VELORA26"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
            className="w-full bg-transparent border-none px-3 text-xs font-mono font-extrabold tracking-widest text-neutral-900 focus:outline-none placeholder:text-neutral-400 uppercase"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-black text-white hover:bg-neutral-800 font-mono text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer shrink-0"
          >
            Apply
          </button>
        </div>
      </form>

      <div className="space-y-3.5 py-4 border-y border-neutral-100 text-sm font-mono">
        <div className="flex items-center justify-between text-neutral-600 font-bold">
          <span>Subtotal Valuation</span>
          <span className="text-neutral-900 font-bold">EGP {subtotal.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between text-neutral-600 font-bold">
          <span>Expedited Shipping</span>
          <span className={shipping === 0 ? "text-emerald-600 font-extrabold" : "text-neutral-900 font-bold"}>
            {shipping === 0 ? "FREE EXPRESS" : `EGP ${shipping.toLocaleString()}`}
          </span>
        </div>
        <div className="flex items-center justify-between text-neutral-600 font-bold">
          <span>Estimated Tax & VAT</span>
          <span className="text-neutral-400">Included in valuation</span>
        </div>
      </div>

      <div className="flex items-baseline justify-between pt-2">
        <span className="text-base font-extrabold text-neutral-900">Total Acquisition</span>
        <span className="text-3xl font-black font-mono text-neutral-900 tracking-tight">
          EGP {total.toLocaleString()}
        </span>
      </div>

      <div className="space-y-3 pt-4">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={onCheckout}
          className="w-full py-5 rounded-full bg-[#111111] text-white hover:bg-neutral-800 font-mono text-xs font-black uppercase tracking-[0.22em] shadow-[0_15px_35px_rgba(0,0,0,0.2)] hover:shadow-[0_22px_48px_rgba(0,0,0,0.3)] transition-all flex items-center justify-center gap-3 cursor-pointer"
        >
          <span>Proceed to Checkout</span>
          <FaArrowRight className="text-[#E8DCCF]" />
        </motion.button>

        <Link
          to="/allProducts"
          className="w-full py-4 rounded-full bg-white hover:bg-black text-neutral-800 hover:text-white border border-neutral-300 hover:border-black font-mono text-xs font-black uppercase tracking-[0.18em] transition-all text-center block cursor-pointer"
        >
          Continue Shopping
        </Link>
      </div>

      <div className="pt-6 border-t border-neutral-100 space-y-3">
        <div className="flex items-center justify-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
          <FaShieldAlt className="text-[#E8DCCF] text-sm" />
          <span>Atelier 256-Bit SSL Encryption</span>
        </div>
        <div className="flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-neutral-50 border border-neutral-100 text-[11px] font-mono text-neutral-500 font-extrabold uppercase tracking-wider">
          <span>VISA</span> • <span>MASTERCARD</span> • <span>APPLE PAY</span> • <span>AMEX</span>
        </div>
      </div>
    </motion.div>
  );
};

const MobileStickyCheckoutBar = ({ subtotal, totalItems, onCheckout }) => (
  <div className="fixed bottom-4 inset-x-4 lg:hidden z-50 bg-white/95 backdrop-blur-2xl border border-neutral-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.25)] rounded-[2.5rem] p-3.5 px-6 flex items-center justify-between gap-4 border-t-2 border-t-black">
    <div>
      <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-extrabold block">
        {totalItems} Selected Items
      </span>
      <p className="text-base font-black font-mono text-neutral-900 tracking-tight">
        EGP {subtotal.toLocaleString()}
      </p>
    </div>
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      onClick={onCheckout}
      className="px-7 py-4 rounded-2xl bg-[#111111] text-white hover:bg-neutral-800 font-mono text-[11px] font-black uppercase tracking-[0.18em] shadow-[0_10px_25px_rgba(0,0,0,0.2)] flex items-center gap-2 cursor-pointer"
    >
      <span>Checkout</span>
      <FaArrowRight className="text-[#E8DCCF]" />
    </motion.button>
  </div>
);

const RecommendedProducts = ({ cartIds = [] }) => {
  const { addProductToWishlist, removeProductFromWishlist, wishlistProductsId } = useContext(wishlistContext) || { wishlistProductsId: [] };
  const { data, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => axios.get('https://ecommerce.routemisr.com/api/v1/products'),
  });

  const recommendations = React.useMemo(() => {
    const all = data?.data?.data || [];
    const filtered = all.filter(p => !cartIds.includes(p._id));
    return filtered.slice(0, 4);
  }, [data, cartIds]);

  if (isLoading || !recommendations.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mt-24 pt-16 border-t border-neutral-200/80"
    >
      <div className="flex items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-neutral-400 block mb-1">
            Archival Curation
          </span>
          <h3 className="text-3xl font-serif font-extrabold tracking-tight text-[#111111]">You May Also Like</h3>
        </div>
        <Link
          to="/allProducts"
          className="text-xs font-mono uppercase tracking-widest font-extrabold text-black hover:text-neutral-600 flex items-center gap-2 transition-colors"
        >
          <span>Explore All</span>
          <FaArrowRight className="text-[#E8DCCF]" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendations.map(prod => {
          const isWishlisted = wishlistProductsId?.includes(prod._id);
          return (
            <motion.div
              key={prod._id}
              whileHover={{ y: -5 }}
              className="rounded-3xl bg-white border border-neutral-200/80 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col overflow-hidden group relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                <img
                  src={prod.imageCover}
                  alt={prod.title}
                  className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-out"
                />
                {addProductToWishlist && (
                  <button
                    type="button"
                    onClick={() => {
                      if (isWishlisted) removeProductFromWishlist(prod._id);
                      else addProductToWishlist(prod._id);
                    }}
                    className={`absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-xl border transition-all cursor-pointer ${
                      isWishlisted
                        ? "bg-red-50/90 border-red-200 text-red-600 shadow-sm"
                        : "bg-white/80 border-white/60 text-neutral-700 hover:bg-black hover:text-white"
                    }`}
                    aria-label="Toggle wishlist"
                  >
                    <FaHeart className="text-sm" />
                  </button>
                )}
                <Link to={`/productDetails/${prod._id}`} className="absolute inset-0 z-10" aria-label={`View ${prod.title}`} />
              </div>

              <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold block">
                    {prod.category?.name || "Edition"}
                  </span>
                  <Link to={`/productDetails/${prod._id}`} className="block mt-1">
                    <h4 className="text-sm font-bold text-neutral-900 truncate group-hover:text-neutral-600 transition-colors">
                      {prod.title}
                    </h4>
                  </Link>
                  <p className="text-base font-black font-mono text-neutral-900 mt-2">
                    EGP {prod.price?.toLocaleString()}
                  </p>
                </div>
                <Link
                  to={`/productDetails/${prod._id}`}
                  className="w-full py-3 rounded-2xl bg-neutral-900 hover:bg-black text-white font-mono text-[11px] font-extrabold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm hover:shadow-md"
                >
                  <span>Acquire Piece</span>
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

const CartEmptyState = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    className="my-12 py-20 px-6 rounded-[2.5rem] bg-white border border-neutral-200/80 shadow-sm flex flex-col items-center text-center max-w-3xl mx-auto"
  >
    <motion.div
      animate={{ y: [0, -14, 0], rotate: [0, 3, -3, 0] }}
      transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-neutral-50 border-2 border-neutral-200 flex items-center justify-center text-5xl sm:text-6xl text-neutral-300 mb-8 shadow-inner"
    >
      <FaShoppingBag />
    </motion.div>

    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold tracking-tight text-[#111111]">
      Your Bag is Empty
    </h2>
    <p className="text-sm sm:text-base text-neutral-500 mt-4 max-w-md font-light leading-relaxed">
      Looks like you haven't added any luxury attire or signature pieces to your curation yet.
    </p>

    <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto">
      <Link
        to="/allProducts"
        className="w-full sm:w-auto px-9 py-4 rounded-full bg-[#111111] hover:bg-neutral-800 text-white font-mono text-xs font-black uppercase tracking-[0.2em] transition-all shadow-[0_15px_35px_rgba(0,0,0,0.22)] hover:shadow-[0_22px_45px_rgba(0,0,0,0.32)] flex items-center justify-center gap-2.5 cursor-pointer"
      >
        <span>Browse Products</span>
        <FaArrowRight className="text-[#E8DCCF]" />
      </Link>
      <Link
        to="/"
        className="w-full sm:w-auto px-9 py-4 rounded-full bg-white hover:bg-black text-neutral-900 hover:text-white border border-neutral-300 hover:border-black font-mono text-xs font-black uppercase tracking-[0.2em] transition-all cursor-pointer"
      >
        Continue Shopping
      </Link>
    </div>
  </motion.div>
);

const CartSkeleton = () => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-10 animate-pulse">
    <div className="lg:col-span-8 space-y-6">
      <div className="h-16 bg-neutral-200/80 rounded-3xl w-full" />
      {[...Array(3)].map((_, idx) => (
        <div key={idx} className="p-6 rounded-3xl bg-white border border-neutral-200/80 shadow-sm flex items-center gap-6">
          <div className="w-28 h-32 sm:w-36 sm:h-40 rounded-2xl bg-neutral-200 shrink-0" />
          <div className="flex-1 space-y-3">
            <div className="h-3 w-1/4 bg-neutral-200 rounded-full" />
            <div className="h-6 w-3/4 bg-neutral-300 rounded-lg" />
            <div className="h-7 w-1/3 bg-neutral-200 rounded-lg pt-2" />
          </div>
        </div>
      ))}
    </div>
    <div className="lg:col-span-4">
      <div className="p-8 rounded-3xl bg-white border border-neutral-200/80 h-96 w-full space-y-6">
        <div className="h-7 w-1/2 bg-neutral-300 rounded-lg" />
        <div className="h-12 bg-neutral-100 rounded-2xl" />
        <div className="space-y-3 pt-4">
          <div className="h-4 bg-neutral-200 rounded-full w-full" />
          <div className="h-4 bg-neutral-200 rounded-full w-4/5" />
          <div className="h-6 bg-neutral-300 rounded-lg w-full pt-4" />
        </div>
        <div className="h-14 bg-neutral-200 rounded-full w-full mt-6" />
      </div>
    </div>
  </div>
);

export default function Cart() {
  const { getUserCart, cartProducts, totalCartPrice, updateCount, deleteCartItem } = useContext(cartContext);
  const [counter, setCounter] = useState(1);

  const increaseCounter = () => {
    if (counter < 50) {
      setCounter(counter + 1);
    }
  };

  const decreaseCounter = () => {
    if (counter > 1) {
      setCounter(counter - 1);
    }
  };

  useEffect(() => {
    getUserCart();
  }, []);

  function handleProductQuantity(id, newCount) {
    updateCount(id, newCount);
  }

  function handleDeleteProduct(id) {
    deleteCartItem(id);
  }

  const handleProceedToCheckout = () => {
    toast.success("Proceeding to secure Atelier checkout...", { duration: 3500, position: "top-right" });
  };

  const totalItemsCount = useMemo(() => {
    if (!cartProducts || !Array.isArray(cartProducts)) return 0;
    return cartProducts.reduce((sum, item) => sum + (item.count || 1), 0);
  }, [cartProducts]);

  const cartProductIds = useMemo(() => {
    if (!cartProducts || !Array.isArray(cartProducts)) return [];
    return cartProducts.map(i => i?.product?._id).filter(Boolean);
  }, [cartProducts]);

  return (
    <div className="bg-[#FAFAFA] min-h-screen py-16 sm:py-24 font-sans text-neutral-900 select-none sm:select-auto">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12">
        <CartHero totalItems={totalItemsCount} subtotal={totalCartPrice || 0} />

        {!cartProducts ? (
          <div>
            <div className="flex justify-center items-center py-8">
              <div className="flex flex-col items-center gap-3">
                <BounceLoader color="#111111" size={40} />
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-bold">
                  Syncing Atelier Curation...
                </span>
              </div>
            </div>
            <CartSkeleton />
          </div>
        ) : cartProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-8 space-y-6 w-full">
                <FreeShippingBar subtotal={totalCartPrice || 0} />

                <motion.div layout className="space-y-4">
                  <AnimatePresence>
                    {cartProducts.map((product) => (
                      <CartItemCard
                        key={product?.product?._id || Math.random()}
                        item={product}
                        onUpdateQty={handleProductQuantity}
                        onDelete={handleDeleteProduct}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>

              <div className="lg:col-span-4 w-full">
                <OrderSummaryCard
                  subtotal={totalCartPrice || 0}
                  onCheckout={handleProceedToCheckout}
                />
              </div>
            </div>

            <RecommendedProducts cartIds={cartProductIds} />

            <MobileStickyCheckoutBar
              subtotal={totalCartPrice || 0}
              totalItems={totalItemsCount}
              onCheckout={handleProceedToCheckout}
            />
          </>
        ) : (
          <>
            <CartEmptyState />
            <RecommendedProducts cartIds={[]} />
          </>
        )}
      </div>
    </div>
  );
}
