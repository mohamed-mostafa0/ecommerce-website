import React, { useContext, useEffect, useMemo, useState } from 'react';
import { wishlistContext } from '../../context/WishlistContext';
import { cartContext } from '../../context/CartContext';
import { BounceLoader } from 'react-spinners';
import { Link, useNavigate } from 'react-router-dom';
import { IoHeartDislikeOutline, IoHeartDislike } from "react-icons/io5";
import { IoIosStar } from "react-icons/io";
import { FaHeart, FaShoppingBag, FaArrowRight, FaTrash, FaRegHeart, FaCheck } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import toast from 'react-hot-toast';

const StatCard = ({ label, value, sub }) => (
  <motion.div
    whileHover={{ y: -3 }}
    transition={{ duration: 0.25 }}
    className="p-6 rounded-3xl bg-white border border-neutral-200/80 shadow-sm hover:shadow-[0_15px_35px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col justify-between"
  >
    <span className="text-[11px] font-mono uppercase tracking-[0.18em] font-extrabold text-neutral-400">{label}</span>
    <div className="mt-3">
      <p className="text-2xl sm:text-3xl font-extrabold font-mono text-neutral-900 tracking-tight">{value}</p>
      {sub && <span className="text-xs font-mono text-neutral-500 block mt-1">{sub}</span>}
    </div>
  </motion.div>
);

const WishlistHero = ({ totalCount, totalValue, recentTitle }) => (
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12"
  >
    <div className="lg:col-span-5 space-y-4">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-200/80 shadow-2xs">
        <span className="text-[#E8DCCF] text-base"><FaHeart /></span>
        <span className="text-xs font-mono font-black uppercase tracking-widest text-[#111111]">VELORA WISHLIST</span>
      </div>
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold tracking-tight text-[#111111] leading-[1.06]">
        Curated Archive
      </h1>
      <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed max-w-md">
        Keep everything you love in one personal sanctuary. A dedicated space for your selected luxury fashion pieces and timeless attire.
      </p>
    </div>

    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard label="Saved Items" value={`${totalCount} Pieces`} sub="Active Requisitions" />
      <StatCard label="Total Valuation" value={`EGP ${totalValue.toLocaleString()}`} sub="Estimated Portfolio" />
      <StatCard label="Recently Added" value={recentTitle || "Archive Empty"} sub="Latest Addition" />
    </div>
  </motion.div>
);

const WishlistSummaryBar = ({ totalCount, totalValue, onClearUI }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.15 }}
    className="mb-10 p-4 sm:p-6 rounded-[2rem] bg-white/85 backdrop-blur-2xl border border-neutral-200/80 shadow-[0_15px_40px_rgba(0,0,0,0.05)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
  >
    <div className="flex items-center gap-4 sm:gap-6 px-2">
      <div>
        <span className="text-xs font-mono text-neutral-500 font-medium block">Total Curation:</span>
        <span className="text-lg font-bold font-mono text-neutral-900">{totalCount} Saved Items</span>
      </div>
      <div className="h-8 w-px bg-neutral-200 hidden sm:block" />
      <div className="hidden sm:block">
        <span className="text-xs font-mono text-neutral-500 font-medium block">Portfolio Value:</span>
        <span className="text-lg font-bold font-mono text-emerald-800">EGP {totalValue.toLocaleString()}</span>
      </div>
    </div>

    <div className="flex items-center gap-3">
      <Link
        to="/allProducts"
        className="flex-1 sm:flex-none px-6 py-3.5 rounded-full bg-[#111111] text-white hover:bg-neutral-800 font-mono text-[11px] font-black uppercase tracking-[0.18em] transition-all shadow-[0_10px_20px_rgba(0,0,0,0.18)] hover:shadow-[0_15px_28px_rgba(0,0,0,0.28)] text-center cursor-pointer"
      >
        Continue Shopping
      </Link>
      <button
        type="button"
        onClick={onClearUI}
        className="px-5 py-3.5 rounded-full bg-white border border-neutral-300 hover:border-black text-neutral-700 hover:text-black font-mono text-[11px] font-bold uppercase tracking-wider transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer shrink-0"
      >
        <FaTrash className="text-neutral-400" />
        <span className="hidden sm:inline">Clear Wishlist</span>
      </button>
    </div>
  </motion.div>
);

const WishlistCard = ({ product, onRemove, onAddToCart }) => {
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemoveClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsRemoving(true);
    onRemove(product._id);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(product._id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.88, y: -20 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`rounded-3xl bg-white border border-neutral-200/80 shadow-sm hover:shadow-2xl transition-shadow duration-500 flex flex-col overflow-hidden group relative ${
        isRemoving ? "opacity-40 pointer-events-none" : ""
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100 p-2 sm:p-3">
        <div className="w-full h-full rounded-2xl overflow-hidden bg-neutral-50 relative">
          <Link to={`/productDetails/${product._id}`} aria-label={`View details of ${product.title}`}>
            <img
              src={product.imageCover}
              alt={product.title}
              className="w-full h-full object-cover object-center transform group-hover:scale-108 transition-transform duration-700 ease-out"
            />
          </Link>

          <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          <motion.button
            type="button"
            whileHover={{ scale: 1.12, rotate: 12 }}
            whileTap={{ scale: 0.85 }}
            onClick={handleRemoveClick}
            className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-white/95 backdrop-blur-xl border border-neutral-200/80 shadow-[0_8px_20px_rgba(0,0,0,0.12)] flex items-center justify-center text-neutral-800 hover:bg-red-500 hover:text-white hover:border-red-500 transition-colors duration-200 cursor-pointer"
            aria-label="Remove from wishlist"
          >
            <IoHeartDislike className="text-xl transition-transform" />
          </motion.button>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 font-extrabold truncate">
              {product.category?.name || "Archival Piece"}
            </span>
            <div className="flex items-center text-[#E8DCCF] text-xs shrink-0 gap-0.5 font-mono text-neutral-700 font-bold">
              <IoIosStar className="text-[#E8DCCF]" />
              <span>{product.ratingsAverage || "4.8"}</span>
              <span className="text-neutral-300 text-[10px] ml-0.5">({product.ratingsQuantity || 124})</span>
            </div>
          </div>

          <Link to={`/productDetails/${product._id}`}>
            <h5 className="text-sm sm:text-base font-bold text-neutral-900 line-clamp-2 group-hover:text-neutral-600 transition-colors leading-snug">
              {product.title}
            </h5>
          </Link>

          <p className="text-lg sm:text-xl font-black font-mono text-neutral-900 mt-3 tracking-tight">
            EGP {product.price?.toLocaleString()}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-neutral-100">
          <Link
            to={`/productDetails/${product._id}`}
            className="py-3 px-3 rounded-full bg-neutral-100 hover:bg-neutral-200/80 text-neutral-800 font-mono text-[11px] font-extrabold uppercase tracking-wider text-center transition-colors shadow-2xs flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Details</span>
          </Link>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleCartClick}
            className="py-3 px-3 rounded-full bg-[#111111] hover:bg-neutral-800 text-white font-mono text-[11px] font-extrabold uppercase tracking-wider text-center transition-all shadow-[0_8px_15px_rgba(0,0,0,0.18)] hover:shadow-[0_12px_22px_rgba(0,0,0,0.26)] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <FaShoppingBag className="text-[#E8DCCF] text-[10px]" />
            <span>Add to Cart</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const WishlistEmptyState = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    className="my-12 py-20 px-6 rounded-[2.5rem] bg-white border border-neutral-200/80 shadow-sm flex flex-col items-center text-center max-w-3xl mx-auto"
  >
    <motion.div
      animate={{ y: [0, -12, 0], scale: [1, 1.03, 1] }}
      transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
      className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-neutral-50 border-2 border-neutral-200 flex items-center justify-center text-5xl sm:text-6xl text-neutral-300 mb-8 shadow-inner"
    >
      <FaRegHeart />
    </motion.div>

    <h2 className="text-3xl sm:text-4xl font-serif font-extrabold tracking-tight text-[#111111]">
      Your Wishlist is Empty
    </h2>
    <p className="text-sm sm:text-base text-neutral-500 mt-3 max-w-md font-light leading-relaxed">
      Save luxury fashion attire and sophisticated essentials to effortlessly revisit your curated favorites whenever inspiration strikes.
    </p>

    <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto">
      <Link
        to="/allProducts"
        className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#111111] hover:bg-neutral-800 text-white font-mono text-xs font-black uppercase tracking-[0.2em] transition-all shadow-[0_15px_30px_rgba(0,0,0,0.22)] hover:shadow-[0_20px_42px_rgba(0,0,0,0.32)] flex items-center justify-center gap-2 cursor-pointer"
      >
        <span>Browse Products</span>
        <FaArrowRight className="text-[#E8DCCF]" />
      </Link>
      <Link
        to="/"
        className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-black text-neutral-900 hover:text-white border border-neutral-300 hover:border-black font-mono text-xs font-black uppercase tracking-[0.2em] transition-all cursor-pointer"
      >
        Continue Shopping
      </Link>
    </div>
  </motion.div>
);

const WishlistSkeleton = () => (
  <div className="space-y-10 my-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(8)].map((_, idx) => (
        <div key={idx} className="p-4 rounded-3xl bg-white border border-neutral-200/80 shadow-sm flex flex-col gap-4 animate-pulse">
          <div className="aspect-[4/5] w-full rounded-2xl bg-neutral-200/80" />
          <div className="space-y-2 px-2">
            <div className="h-3 w-1/3 bg-neutral-200 rounded-full" />
            <div className="h-5 w-4/5 bg-neutral-300 rounded-lg" />
            <div className="h-6 w-1/2 bg-neutral-200 rounded-lg pt-2" />
          </div>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-100 px-1">
            <div className="h-10 rounded-full bg-neutral-200/80" />
            <div className="h-10 rounded-full bg-neutral-300/90" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function Wishlist() {
  const { getUserWishlist, wishlistProducts, numOfWishlistItems, removeProductFromWishlist, wishlistProductsId } = useContext(wishlistContext);
  const { addProductToCart } = useContext(cartContext) || {};
  const navigate = useNavigate();
  const [clearedUIIds, setClearedUIIds] = useState([]);

  useEffect(() => {
    getUserWishlist();
  }, [wishlistProductsId]);

  function handleRemoveFromWishlist(id) {
    removeProductFromWishlist(id);
    toast.success("Removed from Wishlist", {
      duration: 2000,
      position: "top-right",
    });
  }

  async function handleAddToCart(id) {
    if (addProductToCart) {
      const res = await addProductToCart(id);
      if (res) {
        toast.success("Added to Cart", { duration: 2500, position: "top-right" });
      } else if (!localStorage.getItem('token')) {
        navigate('/signin');
      } else {
        toast.error("Please sign in first", { duration: 2500, position: "top-right" });
      }
    } else {
      navigate(`/productDetails/${id}`);
    }
  }

  function handleClearWishlistUI() {
    if (!wishlistProducts || wishlistProducts.length === 0) return;
    wishlistProducts.forEach((prod) => {
      removeProductFromWishlist(prod._id);
    });
    toast.success("Wishlist Archive Cleared", { duration: 2500, position: "top-right" });
  }

  const activeProducts = useMemo(() => {
    if (!wishlistProducts) return null;
    return wishlistProducts.filter(item => !clearedUIIds.includes(item._id));
  }, [wishlistProducts, clearedUIIds]);

  const stats = useMemo(() => {
    if (!activeProducts || activeProducts.length === 0) {
      return { count: 0, totalValue: 0, recentTitle: null };
    }
    const totalValue = activeProducts.reduce((sum, item) => sum + (Number(item.price) || 0), 0);
    const recentTitle = activeProducts[0]?.title ? `${activeProducts[0].title.substring(0, 20)}...` : "Archival Piece";
    return { count: activeProducts.length, totalValue, recentTitle };
  }, [activeProducts]);

  return (
    <div className="bg-[#FAFAFA] min-h-screen py-16 sm:py-24 font-sans text-neutral-900">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12">
        <WishlistHero
          totalCount={numOfWishlistItems !== undefined ? numOfWishlistItems : stats.count}
          totalValue={stats.totalValue}
          recentTitle={stats.recentTitle}
        />

        {!activeProducts ? (
          <div>
            <div className="flex justify-center items-center py-12">
              <div className="flex flex-col items-center gap-3">
                <BounceLoader color="#111111" size={40} />
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-bold">
                  Syncing Archival Favorites...
                </span>
              </div>
            </div>
            <WishlistSkeleton />
          </div>
        ) : activeProducts.length > 0 ? (
          <>
            <WishlistSummaryBar
              totalCount={numOfWishlistItems !== undefined ? numOfWishlistItems : stats.count}
              totalValue={stats.totalValue}
              onClearUI={handleClearWishlistUI}
            />

            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7 items-stretch"
            >
              <AnimatePresence>
                {activeProducts.map((product) => (
                  <WishlistCard
                    key={product._id}
                    product={product}
                    onRemove={handleRemoveFromWishlist}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </>
        ) : (
          <WishlistEmptyState />
        )}
      </div>
    </div>
  );
}
