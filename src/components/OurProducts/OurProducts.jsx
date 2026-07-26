import React, { useContext, useEffect, useMemo, useCallback } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaStar, FaHeart, FaArrowRight, FaShoppingBag, FaEye } from "react-icons/fa";
import { cartContext } from "../../context/CartContext";
import { wishlistContext } from "../../context/WishlistContext";

const SectionHeader = ({ onExploreAll }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-14 lg:mb-18 flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-neutral-200/80"
  >
    <div className="max-w-2xl">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-neutral-200/90 text-neutral-800 text-xs font-mono font-bold uppercase tracking-[0.2em] mb-4 shadow-2xs">
        <span>VELORA SIGNATURE ARCHIVE</span>
      </div>
      <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-[#111111] leading-none">
        Signature Collection <br />
        <span className="font-light italic text-neutral-500">By VELORA.</span>
      </h2>
      <p className="mt-5 text-neutral-600 text-sm sm:text-base leading-relaxed font-light">
        Discover handpicked pieces from our signature collection. Each design reflects our commitment to quality, comfort, and modern luxury.
      </p>
    </div>

    <Link
      to="/allProducts"
      onClick={onExploreAll}
      className="inline-flex items-center justify-between sm:justify-center gap-3 px-6 py-4 rounded-2xl bg-[#111111] text-white hover:bg-neutral-800 border border-neutral-800 font-mono text-xs uppercase tracking-widest font-extrabold shadow-sm hover:shadow-[0_15px_35px_rgba(0,0,0,0.2)] transition-all duration-300 group shrink-0 cursor-pointer"
    >
      <span>Explore Complete Collection</span>
      <FaArrowRight className="text-[#E8DCCF] text-xs transform group-hover:translate-x-1.5 transition-transform" />
    </Link>
  </motion.div>
);

const Rating = React.memo(({ rating = 4.8, count = 120 }) => {
  const roundedRating = Number(rating || 4.5).toFixed(1);
  return (
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-neutral-100/90 text-neutral-800 font-mono text-[11px] font-extrabold">
      <FaStar className="text-[#E8DCCF] text-xs shrink-0" />
      <span>{roundedRating}</span>
      <span className="text-neutral-400 font-normal">({count || 98})</span>
    </div>
  );
});

const WishlistButton = React.memo(({ isWishlisted, onToggle, title }) => (
  <motion.button
    type="button"
    aria-label={isWishlisted ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
    whileHover={{ scale: 1.12 }}
    whileTap={{ scale: 0.9 }}
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      onToggle();
    }}
    className={`absolute top-4 right-4 z-20 w-11 h-11 rounded-full backdrop-blur-xl flex items-center justify-center transition-all duration-300 shadow-[0_8px_25px_rgba(0,0,0,0.12)] cursor-pointer border ${
      isWishlisted
        ? "bg-red-500/90 text-white border-red-400"
        : "bg-white/80 hover:bg-white text-neutral-600 hover:text-red-500 border-white/60"
    }`}
  >
    <FaHeart className={`text-base transition-colors ${isWishlisted ? "text-white" : "fill-current"}`} />
  </motion.button>
));

const CTAButton = React.memo(({ onClick, label = "Add to Cart", icon: Icon = FaShoppingBag, primary = true }) => (
  <motion.button
    type="button"
    whileHover={{ y: -2, scale: 1.01 }}
    whileTap={{ scale: 0.96 }}
    onClick={onClick}
    className={`w-full py-3.5 px-5 rounded-xl font-mono text-xs font-extrabold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer shadow-sm ${
      primary
        ? "bg-[#111111] text-white hover:bg-neutral-800 shadow-[0_10px_25px_rgba(0,0,0,0.15)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.25)]"
        : "bg-white hover:bg-neutral-100 text-neutral-900 border border-neutral-300"
    }`}
  >
    {Icon && <Icon className="text-[#E8DCCF] text-xs shrink-0" />}
    <span>{label}</span>
  </motion.button>
));

const ProductCard = React.memo(({ product, isWishlisted, onAddToCart, onToggleWishlist, isFeatured = false }) => {
  const categoryName = product.category?.name || "Curated Edition";
  const price = product.price || 0;
  const oldPrice = product.price > 800 ? Math.round(price * 1.18) : null;
  const discountPercent = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative bg-white rounded-[2rem] border border-neutral-200/80 hover:border-neutral-400/80 shadow-xs hover:shadow-[0_25px_65px_rgba(0,0,0,0.12)] transition-all duration-500 overflow-hidden flex flex-col justify-between ${
        isFeatured ? "sm:col-span-2 lg:col-span-2" : "col-span-1"
      }`}
    >
      <div className="relative w-full overflow-hidden bg-neutral-100">
        <div className={`w-full relative overflow-hidden ${isFeatured ? "aspect-[16/10] sm:aspect-[21/10]" : "aspect-[4/5]"}`}>
          <img
            src={product.imageCover || product.images?.[0]}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover object-center transform group-hover:scale-106 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </div>

        <div className="absolute top-4 left-4 z-20 flex flex-col gap-1.5 pointer-events-none">
          {isFeatured ? (
            <span className="px-3.5 py-1 bg-[#111111]/95 text-[#FFFFFF] backdrop-blur-md rounded-full font-mono text-[10px] font-bold tracking-[0.18em] uppercase border border-[#E8DCCF]/40 shadow-md">
              Premium Collection
            </span>
          ) : (
            <span className="px-3 py-1 bg-white/95 text-[#111111] border border-neutral-200 rounded-full font-mono text-[10px] font-extrabold uppercase tracking-wider shadow-sm w-fit">
              {discountPercent ? "Limited Edition" : "New Arrival"}
            </span>
          )}
        </div>

        <WishlistButton
          isWishlisted={isWishlisted}
          onToggle={() => onToggleWishlist(product._id)}
          title={product.title}
        />

        <div className="absolute inset-x-0 bottom-4 z-20 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <Link
            to={`/productDetails/${product._id}`}
            className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 bg-white/90 hover:bg-white text-[#111111] rounded-full font-mono text-xs font-bold uppercase tracking-wider shadow-[0_10px_25px_rgba(0,0,0,0.18)] transition-all transform hover:scale-105"
          >
            <FaEye className="text-[#E8DCCF] text-xs" />
            <span>View Details</span>
          </Link>
        </div>
      </div>

      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5 bg-white z-10">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase font-extrabold text-neutral-400 truncate">
              {categoryName}
            </span>
            <Rating rating={product.ratingsAverage} count={product.ratingsQuantity} />
          </div>

          <Link to={`/productDetails/${product._id}`} className="block group/title">
            <h3 className="font-extrabold text-neutral-900 text-lg sm:text-xl tracking-tight leading-snug group-hover/title:text-black line-clamp-1">
              {product.title}
            </h3>
          </Link>

          <div className="flex items-baseline gap-3 pt-1">
            <span className="text-xl sm:text-2xl font-black font-mono text-neutral-900 tracking-tight">
              EGP {price.toLocaleString()}
            </span>
            {oldPrice && (
              <span className="text-sm font-mono text-neutral-400 line-through font-semibold">
                EGP {oldPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-100 flex flex-col gap-3">
          <CTAButton
            onClick={() => onAddToCart(product._id)}
            label="Add to Cart"
            icon={FaShoppingBag}
          />

          <Link
            to={`/productDetails/${product._id}`}
            className="inline-flex items-center justify-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.15em] text-neutral-400 hover:text-neutral-900 py-1 transition-colors group/link"
          >
            <span>View Studio Specs</span>
            <FaArrowRight className="text-[9px] transform group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
});

const ShowroomSkeleton = () => (
  <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 py-24 animate-pulse">
    <div className="h-10 bg-neutral-200 rounded-lg w-1/3 mb-4" />
    <div className="h-6 bg-neutral-200 rounded-lg w-1/2 mb-14" />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      <div className="sm:col-span-2 aspect-[16/9] bg-neutral-200 rounded-[2rem]" />
      <div className="col-span-1 aspect-[4/5] bg-neutral-200 rounded-[2rem]" />
      <div className="col-span-1 aspect-[4/5] bg-neutral-200 rounded-[2rem]" />
      <div className="col-span-1 aspect-[4/5] bg-neutral-200 rounded-[2rem]" />
      <div className="col-span-1 aspect-[4/5] bg-neutral-200 rounded-[2rem]" />
    </div>
  </div>
);

export default function FeaturedProductsSection() {
  const navigate = useNavigate();
  const { addProductToCart } = useContext(cartContext) || {};
  const {
    addProductToWishlist,
    removeProductFromWishlist,
    wishlistProductsId = [],
    getUserWishlist,
  } = useContext(wishlistContext) || {};

  useEffect(() => {
    if (getUserWishlist) getUserWishlist();
  }, [getUserWishlist]);

  const getAllProducts = useCallback(() => {
    return axios.get("https://ecommerce.routemisr.com/api/v1/products");
  }, []);

  const { data, error, isError, isLoading } = useQuery({
    queryKey: ["test"],
    queryFn: getAllProducts,
    staleTime: 3 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });

  const handleAddToCart = useCallback(
    async (id) => {
      if (!addProductToCart) return;
      const res = await addProductToCart(id);
      if (res) {
        toast.success("Added To Showroom Bag", { duration: 3000, position: "top-right" });
      } else if (!res && !localStorage.getItem("token")) {
        navigate("/signin");
      } else {
        toast.error("Unable to add piece at this moment", { duration: 3000, position: "top-right" });
      }
    },
    [addProductToCart, navigate]
  );

  const handleToggleWishlist = useCallback(
    (id) => {
      if (!addProductToWishlist || !removeProductFromWishlist) return;
      if (wishlistProductsId.includes(id)) {
        removeProductFromWishlist(id);
        toast.success("Removed from Private Archive", { duration: 2000, position: "top-right" });
      } else {
        addProductToWishlist(id);
        toast.success("Saved to Private Archive", { duration: 2000, position: "top-right" });
      }
    },
    [wishlistProductsId, addProductToWishlist, removeProductFromWishlist]
  );

  const curatedProducts = useMemo(() => {
    const allItems = data?.data?.data || [];
    if (!allItems.length) return [];
    const selected = allItems.slice(25, 33);
    return selected.length >= 4 ? selected : allItems.slice(0, 6);
  }, [data]);

  if (isLoading) {
    return <ShowroomSkeleton />;
  }

  if (isError) {
    return (
      <div className="py-24 text-center">
        <p className="text-red-500 font-mono font-bold text-sm">Sanctuary Sync Error: {error?.message || "Failed to retrieve campaign data."}</p>
      </div>
    );
  }

  return (
    <section
      id="ourProducts"
      aria-label="FreshCart Curated Featured Products"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-neutral-50/70 via-white to-stone-50 overflow-hidden font-sans select-none sm:select-auto"
    >
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-amber-500/5 blur-[120px]" />
        <div className="absolute bottom-1/3 -right-32 w-96 h-96 rounded-full bg-neutral-900/5 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] opacity-50" />
      </div>

      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <SectionHeader />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {curatedProducts.map((product, index) => (
            <ProductCard
              key={product._id}
              product={product}
              isWishlisted={wishlistProductsId.includes(product._id)}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              isFeatured={index === 0} 
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 sm:mt-24 text-center flex flex-col items-center justify-center"
        >
          <div className="w-12 h-[1px] bg-neutral-300 mb-8" />
          <Link to="/allProducts" className="inline-block group">
            <motion.div
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-5 bg-black hover:bg-neutral-800 text-white rounded-2xl font-mono text-xs font-black uppercase tracking-[0.2em] shadow-[0_15px_35px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.3)] transition-all duration-300 flex items-center gap-4 cursor-pointer"
            >
              <span>Explore Complete Catalogue</span>
              <span className="w-7 h-7 rounded-full bg-amber-400 text-black flex items-center justify-center font-bold text-[10px] transform group-hover:translate-x-1.5 transition-transform duration-300">
                →
              </span>
            </motion.div>
          </Link>
          <p className="mt-4 text-[11px] font-mono text-neutral-400 uppercase tracking-widest font-semibold">
            Over 100+ precision textile & acoustic pieces available
          </p>
        </motion.div>
      </div>
    </section>
  );
}
