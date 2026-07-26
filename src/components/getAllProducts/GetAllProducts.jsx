import React, { useContext, useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { cartContext } from "../../context/CartContext";
import { wishlistContext } from "../../context/WishlistContext";
import { 
  FaStar, 
  FaHeart, 
  FaSearch, 
  FaTimes, 
  FaArrowRight, 
  FaChevronLeft, 
  FaChevronRight, 
  FaSlidersH,
  FaEye
} from "react-icons/fa";

const ITEMS_PER_PAGE = 12;

const ShowroomHero = () => (
  <section aria-label="Collections Showroom Hero" className="relative mb-14 pt-6 pb-12 border-b border-neutral-200/80 overflow-hidden">
    <div className="absolute inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_70%_70%_at_50%_-10%,rgba(0,0,0,0.04),transparent)]" />
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-start lg:flex-row lg:items-end justify-between gap-6"
    >
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-100 text-neutral-800 text-[10px] font-mono tracking-[0.2em] uppercase font-bold mb-4 border border-neutral-200/70 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
          Showroom Collection
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-900 leading-[1.05]">
          Curated For <span className="font-light italic text-neutral-700">Modern Living.</span>
        </h1>
        <p className="text-neutral-500 text-base sm:text-lg mt-4 font-normal leading-relaxed">
          Explore timeless wardrobe architecture and precision sonic engineering. Each piece is rigorously evaluated for longevity, tactile luxury, and everyday brilliance.
        </p>
      </div>
      <div className="text-left lg:text-right font-mono text-xs text-neutral-400 uppercase tracking-widest hidden sm:block">
        <p>FreshCart Global Studio</p>
        <p className="mt-0.5 text-neutral-700 font-bold">Season: Autumn / Winter '26</p>
      </div>
    </motion.div>
  </section>
);

const SkeletonGrid = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 animate-pulse">
    {Array.from({ length: 8 }).map((_, idx) => (
      <div key={idx} className="flex flex-col">
        <div className="w-full aspect-[4/5] bg-neutral-200 rounded-3xl mb-4" />
        <div className="w-1/3 h-3 bg-neutral-200 rounded-full mb-2" />
        <div className="w-3/4 h-5 bg-neutral-300 rounded-lg mb-4" />
        <div className="w-1/2 h-4 bg-neutral-200 rounded-md mb-6" />
        <div className="flex gap-2">
          <div className="flex-1 h-11 bg-neutral-300 rounded-full" />
          <div className="w-20 h-11 bg-neutral-200 rounded-full" />
        </div>
      </div>
    ))}
  </div>
);

const EmptyState = ({ onReset }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="py-24 text-center max-w-md mx-auto my-12 bg-neutral-50/80 backdrop-blur-md rounded-3xl border border-neutral-200/80 p-8 shadow-2xs"
  >
    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mx-auto mb-6 shadow-sm border border-neutral-200 text-neutral-400 text-2xl">
      <FaSearch />
    </div>
    <h3 className="text-xl font-extrabold text-neutral-900 tracking-tight">
      No Matching Essentials Found
    </h3>
    <p className="text-sm text-neutral-500 mt-2 leading-relaxed">
      Your filter specifications did not yield any active pieces in our current showroom inventory.
    </p>
    <button
      onClick={onReset}
      className="mt-6 px-6 py-3 bg-black text-white font-bold text-xs uppercase tracking-wider rounded-full shadow-md hover:bg-neutral-800 transition-all cursor-pointer"
    >
      Reset Showroom Filters
    </button>
  </motion.div>
);

const ProductCard = ({ product, isWishlisted, onAddToCart, onToggleWishlist }) => {
  const isBestSeller = product.ratingsAverage >= 4.7;
  const isNew = product.price > 4500;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group flex flex-col justify-between bg-white rounded-3xl p-3 border border-neutral-200/70 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_45px_rgb(0,0,0,0.1)] transition-all duration-500 relative select-none"
    >
      <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-100 mb-4">
        <Link to={`/productDetails/${product._id}`} className="block w-full h-full">
          <img
            src={product.imageCover}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
            <span className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-[11px] font-mono uppercase font-bold text-neutral-900 shadow-sm flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <FaEye className="text-xs" />
              Quick Preview
            </span>
          </div>
        </Link>

        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {isBestSeller && (
            <span className="px-2.5 py-1 bg-black/85 backdrop-blur-md text-white font-mono text-[9px] font-extrabold uppercase tracking-widest rounded-full shadow-2xs">
              Best Seller
            </span>
          )}
          {isNew && (
            <span className="px-2.5 py-1 bg-amber-400 text-black font-mono text-[9px] font-extrabold uppercase tracking-widest rounded-full shadow-2xs">
              Curated Select
            </span>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.85 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleWishlist(product._id);
          }}
          aria-label="Add to Wishlist"
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/85 backdrop-blur-md border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-red-600 shadow-xs transition-colors duration-200 cursor-pointer z-10"
        >
          <FaHeart className={`text-sm transition-colors duration-300 ${isWishlisted ? "text-red-600 scale-110" : "text-neutral-400 hover:text-red-600"}`} />
        </motion.button>
      </div>

      <div className="flex-1 flex flex-col justify-between px-2 pb-1">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-1">
            {product.category?.name || "Collection"}
          </span>
          <Link to={`/productDetails/${product._id}`}>
            <h3 className="font-extrabold text-neutral-900 text-base line-clamp-1 group-hover:text-black hover:underline transition-colors tracking-tight">
              {product.title}
            </h3>
          </Link>

          <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-neutral-600">
            <div className="flex items-center text-amber-500 text-xs">
              <FaStar />
            </div>
            <span className="font-bold text-neutral-900">{product.ratingsAverage}</span>
            <span className="text-neutral-400">({product.ratingsQuantity || Math.floor(Math.random() * 80) + 12})</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between gap-3">
          <div>
            <span className="text-xs text-neutral-400 uppercase font-mono block leading-none">Price</span>
            <span className="text-lg font-mono font-extrabold text-neutral-900 tracking-tight">
              {product.price.toLocaleString()} <span className="text-xs font-normal text-neutral-500">EGP</span>
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onAddToCart(product._id)}
            className="flex-1 py-3 bg-black text-white rounded-2xl text-xs font-extrabold uppercase tracking-wider hover:bg-neutral-800 transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Add to Cart</span>
          </motion.button>
          <Link to={`/productDetails/${product._id}`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
            >
              View
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default function GetAllProducts() {
  const { addProductToCart } = useContext(cartContext) || {};
  const { addProductToWishlist, removeProductFromWishlist, wishlistProductsId = [], getUserWishlist } = useContext(wishlistContext) || {};
  
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    if (getUserWishlist) getUserWishlist();
  }, []);

  const { data, error, isError, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => axios.get("https://ecommerce.routemisr.com/api/v1/products?limit=50&page=1"),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const rawProducts = data?.data?.data || [];

  const categoryCounts = useMemo(() => {
    const counts = { All: rawProducts.length };
    rawProducts.forEach((p) => {
      const catName = p.category?.name || "Other";
      counts[catName] = (counts[catName] || 0) + 1;
    });
    return counts;
  }, [rawProducts]);

  const categories = useMemo(() => {
    const defaultTabs = ["All", "Men's Fashion", "Women's Fashion", "Electronics"];
    const apiTabs = Object.keys(categoryCounts);
    const uniqueTabs = Array.from(new Set([...defaultTabs, ...apiTabs]));
    return uniqueTabs.filter((tab) => categoryCounts[tab] > 0 || tab === "All");
  }, [categoryCounts]);

  const filteredAndSortedProducts = useMemo(() => {
    let items = [...rawProducts];

    if (activeCategory !== "All") {
      items = items.filter((p) => p.category?.name === activeCategory);
    }

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (p) => 
          p.title.toLowerCase().includes(q) || 
          p.category?.name.toLowerCase().includes(q) ||
          p.brand?.name?.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price-asc":
        items.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        items.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        items.sort((a, b) => b.ratingsAverage - a.ratingsAverage);
        break;
      case "popular":
        items.sort((a, b) => (b.ratingsQuantity || 0) - (a.ratingsQuantity || 0));
        break;
      case "alpha":
        items.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }

    return items;
  }, [rawProducts, activeCategory, searchQuery, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedProducts.length / ITEMS_PER_PAGE) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAndSortedProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAndSortedProducts, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchQuery, sortBy]);

  async function handleAddToCart(id) {
    if (!addProductToCart) return;
    const res = await addProductToCart(id);
    if (res) {
      toast.success("Added To Cart", { duration: 3000, position: "top-right", style: { background: "#000", color: "#fff", fontWeight: "bold" } });
    } else if (!res && !localStorage.getItem("token")) {
      navigate("/signin");
    } else {
      toast.error("Please log in to proceed", { duration: 3000, position: "top-right" });
      navigate("/signin");
    }
  }

  function handleToggleWishlist(id) {
    if (!addProductToWishlist || !removeProductFromWishlist) return;
    if (!localStorage.getItem("token")) {
      toast.error("Please sign in for Wishlist access", { duration: 2500, position: "top-right" });
      navigate("/signin");
      return;
    }

    if (wishlistProductsId.includes(id)) {
      removeProductFromWishlist(id);
      toast.success("Removed from Wishlist", { duration: 2000, position: "top-right", style: { background: "#171717", color: "#fff" } });
    } else {
      addProductToWishlist(id);
      toast.success("Added to Wishlist", { duration: 2000, position: "top-right", style: { background: "#DC2626", color: "#fff", fontWeight: "bold" } });
    }
  }

  const resetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
    setSortBy("newest");
  };

  if (isError) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center px-4 text-center">
        <h2 className="text-2xl font-extrabold text-red-600 mb-2">Showroom Catalog Synchronization Error</h2>
        <p className="text-neutral-500 mb-6 font-mono text-sm">{error?.message || "Failed to load collection inventory."}</p>
        <button onClick={() => window.location.reload()} className="px-6 py-3 bg-black text-white rounded-full text-xs uppercase font-bold cursor-pointer">
          Retry Synchronization
        </button>
      </div>
    );
  }

  return (
    <main className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12 pt-24 pb-28 text-neutral-900">
      <ShowroomHero />

      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-neutral-200/60">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-400">
            <FaSearch />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search essentials, tailoring, or tech..."
            className="w-full pl-11 pr-10 py-3 bg-neutral-100/80 hover:bg-neutral-100 focus:bg-white rounded-full border border-neutral-200 focus:border-black text-sm text-neutral-900 placeholder-neutral-400 font-medium transition-all duration-300 outline-none shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-400 hover:text-black cursor-pointer transition-colors"
            >
              <FaTimes />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-mono uppercase font-bold text-neutral-500">
            <FaSlidersH />
            <span>Sort By</span>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2.5 bg-neutral-100 hover:bg-neutral-200/70 rounded-full border border-neutral-200/80 text-xs font-bold text-neutral-800 uppercase tracking-wider cursor-pointer outline-none transition-all shadow-2xs"
          >
            <option value="newest">Newest Arrival</option>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="alpha">Alphabetical (A–Z)</option>
          </select>
        </div>
      </div>

      <nav aria-label="Showroom Departments" className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          const count = categoryCounts[cat] || 0;
          return (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider shrink-0 transition-colors duration-300 cursor-pointer border select-none flex items-center gap-2 ${
                isActive
                  ? "text-white border-black shadow-md"
                  : "bg-white text-neutral-600 border-neutral-200/80 hover:bg-neutral-100 hover:text-black"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeCategoryChip"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 bg-black rounded-full -z-10"
                />
              )}
              <span>{cat}</span>
              <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-extrabold ${isActive ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-500"}`}>
                {count}
              </span>
            </motion.button>
          );
        })}
      </nav>

      {isLoading ? (
        <SkeletonGrid />
      ) : paginatedProducts.length === 0 ? (
        <EmptyState onReset={resetFilters} />
      ) : (
        <>
          <div className="flex items-center justify-between text-xs font-mono uppercase text-neutral-400 tracking-wider mb-6 pb-2 border-b border-neutral-100">
            <span>
              Showing curated range {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filteredAndSortedProducts.length)} of {filteredAndSortedProducts.length} pieces
            </span>
            <span>Page {currentPage} of {totalPages}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
            <AnimatePresence mode="popLayout">
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  isWishlisted={wishlistProductsId.includes(product._id)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
            </AnimatePresence>
          </div>

          {totalPages > 1 && (
            <div className="mt-20 pt-10 border-t border-neutral-200/80 flex items-center justify-center gap-3">
              <motion.button
                whileHover={currentPage > 1 ? { scale: 1.05 } : {}}
                whileTap={currentPage > 1 ? { scale: 0.95 } : {}}
                disabled={currentPage === 1}
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 400, behavior: "smooth" });
                }}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all ${
                  currentPage === 1 
                    ? "bg-neutral-100 text-neutral-300 border-neutral-200 cursor-not-allowed" 
                    : "bg-white text-neutral-800 border-neutral-300 hover:border-black hover:bg-neutral-900 hover:text-white cursor-pointer shadow-xs"
                }`}
                aria-label="Previous Page"
              >
                <FaChevronLeft className="text-xs" />
              </motion.button>

              <div className="flex items-center gap-1.5 px-2">
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pNum) => (
                  <motion.button
                    key={pNum}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      setCurrentPage(pNum);
                      window.scrollTo({ top: 400, behavior: "smooth" });
                    }}
                    className={`w-10 h-10 rounded-full font-mono text-xs font-extrabold transition-all cursor-pointer ${
                      currentPage === pNum
                        ? "bg-black text-white shadow-md"
                        : "bg-neutral-50 text-neutral-600 hover:bg-neutral-200"
                    }`}
                  >
                    {pNum}
                  </motion.button>
                ))}
              </div>

              <motion.button
                whileHover={currentPage < totalPages ? { scale: 1.05 } : {}}
                whileTap={currentPage < totalPages ? { scale: 0.95 } : {}}
                disabled={currentPage === totalPages}
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 400, behavior: "smooth" });
                }}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all ${
                  currentPage === totalPages 
                    ? "bg-neutral-100 text-neutral-300 border-neutral-200 cursor-not-allowed" 
                    : "bg-white text-neutral-800 border-neutral-300 hover:border-black hover:bg-neutral-900 hover:text-white cursor-pointer shadow-xs"
                }`}
                aria-label="Next Page"
              >
                <FaChevronRight className="text-xs" />
              </motion.button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
