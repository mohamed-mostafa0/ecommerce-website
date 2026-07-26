import axios from 'axios';
import React, { useContext, useEffect, useState, useRef, useId } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { FaHeart, FaStar, FaShoppingBag, FaArrowRight, FaEye } from 'react-icons/fa';
import { RiDiscountPercentFill } from "react-icons/ri";
import { GoPackage } from "react-icons/go";
import {
  FaTruckFast,
  FaLocationDot,
  FaMinus,
  FaPlus,
  FaShareNodes,
  FaCheck,
  FaShieldHalved,
  FaRotateLeft,
  FaBoxOpen,
  FaChevronDown,
  FaSpinner
} from "react-icons/fa6";
import { IoIosStar } from "react-icons/io";
import { cartContext } from '../../context/CartContext';
import { wishlistContext } from '../../context/WishlistContext';

const GallerySection = ({ images = [], settings }) => {
  const [activeThumb, setActiveThumb] = useState(0);
  const sliderRef = useRef(null);

  const handleThumbClick = (index) => {
    setActiveThumb(index);
    if (sliderRef.current && sliderRef.current.slickGoTo) {
      sliderRef.current.slickGoTo(index);
    }
  };

  const modifiedSettings = {
    ...settings,
    beforeChange: (current, next) => setActiveThumb(next),
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4 lg:gap-6 sticky top-28">
      <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto lg:max-h-[580px] py-1 shrink-0 scrollbar-none">
        {images.map((img, idx) => (
          <motion.button
            key={idx}
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleThumbClick(idx)}
            className={`w-16 h-20 sm:w-20 sm:h-24 rounded-2xl overflow-hidden border-2 transition-all duration-300 shrink-0 cursor-pointer ${
              activeThumb === idx
                ? "border-neutral-900 shadow-md ring-1 ring-neutral-900"
                : "border-neutral-200/80 hover:border-neutral-400 opacity-75 hover:opacity-100"
            }`}
            aria-label={`Select thumbnail view ${idx + 1}`}
          >
            <img src={img} alt="" className="w-full h-full object-cover object-center" />
          </motion.button>
        ))}
      </div>

      <div className="flex-1 rounded-3xl overflow-hidden bg-white border border-neutral-200/80 shadow-[0_20px_60px_rgba(0,0,0,0.06)] group relative">
        <Slider ref={sliderRef} {...modifiedSettings} className="w-full">
          {images.map((image, i) => (
            <div key={i} className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-50 outline-none">
              <img
                src={image}
                alt=""
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
            </div>
          ))}
        </Slider>
        <span className="absolute bottom-4 right-4 z-10 px-3 py-1 rounded-full bg-black/75 text-white backdrop-blur-md text-[11px] font-mono font-bold tracking-widest uppercase pointer-events-none">
          {activeThumb + 1} / {images.length}
        </span>
      </div>
    </div>
  );
};

const AccordionItem = ({ title, content, isOpen, onToggle }) => (
  <div className="border-b border-neutral-200/80 overflow-hidden">
    <button
      type="button"
      onClick={onToggle}
      className="w-full py-5 flex items-center justify-between text-left text-sm font-extrabold text-neutral-900 uppercase tracking-widest cursor-pointer group hover:text-black"
    >
      <span>{title}</span>
      <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
        <FaChevronDown className="text-xs text-neutral-400 group-hover:text-neutral-900 transition-colors" />
      </motion.div>
    </button>
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="pb-6 text-sm text-neutral-600 leading-relaxed font-normal space-y-2">
            {content}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const DeliveryCards = () => {
  const items = [
    { icon: FaTruckFast, title: "Free Delivery", desc: "Complimentary express courier on orders over 1,500 EGP." },
    { icon: GoPackage, title: "Premium Packaging", desc: "Archival matte black presentation box and dust bag." },
    { icon: FaRotateLeft, title: "Easy Returns", desc: "30-day seamless home courier collection for returns." },
    { icon: FaShieldHalved, title: "Secure Payment", desc: "256-bit encrypted checkout via Atelier security gates." },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
      {items.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={idx}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="p-5 rounded-2xl bg-white border border-neutral-200/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-900 group-hover:bg-black group-hover:text-amber-400 flex items-center justify-center text-lg transition-colors duration-300">
              <Icon />
            </div>
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900">{card.title}</h4>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{card.desc}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

const HighlightRow = () => {
  const tags = ["100% Original Archival Piece", "Fast Studio Dispatch", "Cash on Delivery Authorized", "Free Returns Guaranteed"];
  return (
    <div className="py-5 px-6 my-8 rounded-2xl bg-neutral-100/80 border border-neutral-200/60 flex flex-wrap items-center justify-between gap-4">
      {tags.map((tag, idx) => (
        <div key={idx} className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-700">
          <span className="w-4 h-4 rounded-full bg-black text-amber-400 flex items-center justify-center text-[9px]">
            <FaCheck />
          </span>
          <span>{tag}</span>
        </div>
      ))}
    </div>
  );
};

const RatingsAndReviews = ({ avg = 4.8, count = 124 }) => {
  const bars = [
    { stars: 5, pct: 78 },
    { stars: 4, pct: 14 },
    { stars: 3, pct: 5 },
    { stars: 2, pct: 2 },
    { stars: 1, pct: 1 },
  ];

  const reviews = [
    {
      name: "Bonnie Green",
      role: "Architectural Stylist, Paris",
      date: "2 days ago",
      stars: 5,
      avatar: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/bonnie-green.png",
      text: "The tactile weight and structural precision of this piece exceed all expectations. FreshCart Studios delivers uncompromised commercial clarity.",
    },
    {
      name: "Marcus Vance",
      role: "Acoustic Engineer, Madrid",
      date: "1 week ago",
      stars: 5,
      avatar: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/michael-gouch.png",
      text: "Effortless acquisition from the digital showroom to arrival in the archival presentation boxing. A landmark modern e-commerce standard.",
    },
    {
      name: "Elena Rostova",
      role: "Design Curator, Milan",
      date: "3 weeks ago",
      stars: 5,
      avatar: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/sofia-mcguire.png",
      text: "Flawless monochrome fabric geometry. The fit across the shoulders feels customized. Anticipating the forthcoming seasonal drops.",
    },
  ];

  return (
    <div className="mt-24 pt-16 border-t border-neutral-200/80">
      <h3 className="text-3xl font-extrabold tracking-tight text-neutral-900 mb-10">Ratings & Studio Testimonials</h3>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 p-8 rounded-3xl bg-white border border-neutral-200/80 shadow-sm space-y-6">
          <div className="flex items-baseline gap-4">
            <span className="text-6xl font-black font-mono tracking-tight text-neutral-900">{avg}</span>
            <div className="space-y-1">
              <div className="flex items-center text-amber-400 text-lg gap-1">
                {[...Array(5)].map((_, i) => (
                  <IoIosStar key={i} />
                ))}
              </div>
              <p className="text-xs font-mono font-medium text-neutral-500 uppercase tracking-wider">
                Based on {count} Verified Requisitions
              </p>
            </div>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-neutral-100">
            {bars.map((bar) => (
              <div key={bar.stars} className="flex items-center gap-3 text-xs font-mono text-neutral-600 font-bold">
                <span className="w-8 shrink-0 flex items-center gap-1">
                  {bar.stars} <IoIosStar className="text-amber-400" />
                </span>
                <div className="flex-1 h-2 rounded-full bg-neutral-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${bar.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-neutral-900 to-neutral-700"
                  />
                </div>
                <span className="w-9 text-right font-normal text-neutral-400">{bar.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="p-6 sm:p-7 rounded-3xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-[0_15px_35px_rgba(0,0,0,0.06)] transition-all duration-300 space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={rev.avatar} alt={rev.name} className="w-11 h-11 rounded-full object-cover border border-neutral-200" />
                  <div>
                    <h4 className="text-sm font-bold text-neutral-900">{rev.name}</h4>
                    <p className="text-xs text-neutral-500">{rev.role}</p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-neutral-400">{rev.date}</span>
              </div>

              <div className="flex items-center text-amber-400 text-sm gap-1">
                {[...Array(rev.stars)].map((_, i) => (
                  <IoIosStar key={i} />
                ))}
              </div>

              <blockquote className="text-sm font-normal text-neutral-700 leading-relaxed italic">
                "{rev.text}"
              </blockquote>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const RelatedProducts = ({ currentId, currentCategory, onAddToCart, onToggleWishlist, wishlistIds = [] }) => {
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => axios.get("https://ecommerce.routemisr.com/api/v1/products"),
  });

  const related = React.useMemo(() => {
    const all = data?.data?.data || [];
    const filtered = all.filter((item) => item._id !== currentId && item.category?._id === currentCategory?._id);
    return filtered.length >= 2 ? filtered.slice(0, 4) : all.filter((item) => item._id !== currentId).slice(0, 4);
  }, [data, currentId, currentCategory]);

  if (isLoading || !related.length) return null;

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
          <h3 className="text-3xl font-extrabold tracking-tight text-neutral-900">You May Also Like</h3>
        </div>
        <Link
          to="/allProducts"
          className="text-xs font-mono uppercase tracking-widest font-extrabold text-black hover:text-neutral-600 flex items-center gap-2 transition-colors"
        >
          <span>Explore All</span>
          <FaArrowRight className="text-amber-500" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {related.map((prod) => {
          const isWishlisted = wishlistIds.includes(prod._id);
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
                <button
                  type="button"
                  onClick={() => onToggleWishlist(prod._id)}
                  className={`absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-xl border transition-all cursor-pointer ${
                    isWishlisted
                      ? "bg-red-50/90 border-red-200 text-red-600 shadow-sm"
                      : "bg-white/80 border-white/60 text-neutral-700 hover:bg-black hover:text-white"
                  }`}
                  aria-label="Wishlist"
                >
                  <FaHeart className="text-sm" />
                </button>
                <Link
                  to={`/productDetails/${prod._id}`}
                  className="absolute inset-0 z-10"
                  aria-label={`Quick view ${prod.title}`}
                />
              </div>

              <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold block">
                    {prod.category?.name || "Edition"}
                  </span>
                  <Link to={`/productDetails/${prod._id}`} className="block mt-1">
                    <h4 className="text-sm font-bold text-neutral-900 truncate group-hover:text-amber-700 transition-colors">
                      {prod.title}
                    </h4>
                  </Link>
                  <p className="text-base font-black font-mono text-neutral-900 mt-2">
                    EGP {prod.price?.toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToCart(prod._id)}
                  className="w-full py-3 rounded-2xl bg-neutral-900 hover:bg-black text-white font-mono text-[11px] font-extrabold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm hover:shadow-md"
                >
                  <FaShoppingBag className="text-amber-400 text-xs" />
                  <span>Acquire Piece</span>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

const StickyPurchaseBar = ({ product, counter, onAddToCart, visible }) => (
  <AnimatePresence>
    {visible && product && (
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
        className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-8 z-50 bg-white/95 backdrop-blur-2xl border border-neutral-200/90 shadow-[0_25px_60px_rgba(0,0,0,0.22)] rounded-[2.5rem] p-3 sm:py-3.5 sm:px-6 flex items-center justify-between sm:justify-start gap-4 max-w-xl border-t-2 border-t-black"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <img src={product.imageCover} alt="" className="w-12 h-12 rounded-2xl object-cover shrink-0 border border-neutral-200" />
          <div className="min-w-0 pr-2">
            <h5 className="text-xs sm:text-sm font-extrabold text-neutral-900 tracking-tight truncate max-w-[150px] sm:max-w-[200px]">
              {product.title}
            </h5>
            <p className="text-xs font-black font-mono text-amber-700">
              EGP {(product.price * counter).toLocaleString()} <span className="text-neutral-400 text-[10px] font-normal">({counter} pcs)</span>
            </p>
          </div>
        </div>
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddToCart}
          className="px-6 py-3.5 rounded-2xl bg-black text-white hover:bg-neutral-800 font-mono text-[11px] font-black uppercase tracking-[0.15em] shrink-0 cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.2)]"
        >
          Acquire Piece
        </motion.button>
      </motion.div>
    )}
  </AnimatePresence>
);

export default function ProductDetails() {
  const { addProductToCart } = useContext(cartContext);
  const { addProductToWishlist, removeProductFromWishlist, wishlistProductsId, getUserWishlist } = useContext(wishlistContext);
  const [productDetails, setproductDetails] = useState(null);
  const [activeTab, setactiveTab] = useState("S");
  const [active, setactive] = useState(false);
  const [counter, setCounter] = useState(1);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("desc");

  const navigate = useNavigate();
  const { id } = useParams();

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000
  };
  
  const tabs = [
    { name: "S" },
    { name: "M" },
    { name: "L" },
    { name: "XL" }
  ];

  function selected(tabName) {
    setactiveTab(tabName);
  }

  async function getProductDetails() {
    axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
      .then((res) => {
        setproductDetails(res.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    getProductDetails();
    getUserWishlist();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  useEffect(() => {
    if (wishlistProductsId && id) {
      setactive(wishlistProductsId.includes(id));
    }
  }, [wishlistProductsId, id]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 450) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  async function handleAddToCart() {
    const res = await addProductToCart(id);
    if (res) {
      toast.success('Added To Cart', { duration: 3000, position: 'top-right' });
    } else if (!res && !localStorage.getItem('token')) {
      navigate('/signin');
    } else {
      toast.error(navigate('signin'), { duration: 3000, position: 'top-right' });
    }
  }

  function handleAddToWishlist() {
    if (!active) {
      addProductToWishlist(id);
      console.log('added to wishlist');
    } else {
      removeProductFromWishlist(id);
      console.log('removed form wishlist');
    }
    setactive(!active);
  }

  if (!productDetails) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-neutral-400 font-mono text-xs uppercase tracking-[0.2em]">
          <FaSpinner className="text-3xl animate-spin text-black" />
          <span>Opening Sanctuary Archive...</span>
        </div>
      </div>
    );
  }

  const discountPrice = Math.round(productDetails.price * 1.35);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-[#FAFAFA] min-h-screen py-16 sm:py-24 font-sans text-neutral-900 select-none sm:select-auto"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs font-mono uppercase tracking-widest text-neutral-400 flex items-center gap-2">
          <Link to="/" className="hover:text-black transition-colors">Showroom</Link>
          <span>/</span>
          <Link to="/allProducts" className="hover:text-black transition-colors">Archive</Link>
          <span>/</span>
          <span className="text-neutral-900 font-bold truncate max-w-[200px] sm:max-w-md">{productDetails.category.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-6 xl:col-span-5 w-full">
            <GallerySection images={productDetails.images || [productDetails.imageCover]} settings={settings} />
          </div>

          <div className="lg:col-span-6 xl:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-mono uppercase tracking-[0.22em] font-extrabold text-neutral-400">
                  {productDetails.category.name}
                </span>
                <span className="bg-emerald-100 text-emerald-900 border border-emerald-300/80 font-mono text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  <span>In Stock</span>
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-neutral-900 mt-4 leading-[1.08]">
                {productDetails.title}
              </h1>

              <div className="flex items-center gap-4 mt-6">
                <div className="flex items-center text-amber-400 text-base gap-1">
                  {[...Array(Math.floor(productDetails.ratingsAverage || 5))].map((_, idx) => (
                    <IoIosStar key={idx} />
                  ))}
                </div>
                <span className="text-xs font-mono text-neutral-600 font-bold">
                  {productDetails.ratingsAverage || 4.8}
                </span>
                <span className="text-neutral-300">|</span>
                <a href="#reviews" className="text-xs font-mono underline text-neutral-500 hover:text-black transition-colors">
                  {productDetails.ratingsQuantity || 124} verified reviews
                </a>
              </div>

              <div className="flex items-baseline gap-4 mt-8 pt-6 border-t border-neutral-200/80">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-neutral-900 tracking-tight">
                  EGP {productDetails.price?.toLocaleString()}
                </span>
                <span className="text-lg sm:text-xl font-mono text-neutral-400 line-through">
                  EGP {discountPrice.toLocaleString()}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-black text-amber-400 text-[11px] font-mono font-black uppercase tracking-widest">
                  Save 35%
                </span>
              </div>

              <div className="mt-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-900">Select Structural Fit</span>
                  <button type="button" className="text-xs font-mono text-neutral-400 underline hover:text-black cursor-pointer">
                    Atelier Size Matrix
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {tabs.map((tab, idx) => {
                    const isSelected = activeTab === tab.name;
                    return (
                      <motion.button
                        key={idx}
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => selected(tab.name)}
                        className={`py-3.5 sm:py-4 rounded-2xl font-mono text-xs font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm ${
                          isSelected
                            ? "bg-black text-white ring-2 ring-black shadow-[0_8px_20px_rgba(0,0,0,0.2)]"
                            : "bg-white text-neutral-700 border border-neutral-200 hover:border-neutral-400"
                        }`}
                      >
                        {tab.name}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="bg-white rounded-full border border-neutral-200 p-1.5 flex items-center justify-between w-full sm:w-44 shadow-sm shrink-0">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.85 }}
                    onClick={decreaseCounter}
                    disabled={counter <= 1}
                    className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 flex items-center justify-center transition-colors disabled:opacity-40 cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <FaMinus className="text-xs" />
                  </motion.button>
                  
                  <motion.span
                    key={counter}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 350, damping: 20 }}
                    className="font-mono text-sm font-black text-neutral-900"
                  >
                    {counter}
                  </motion.span>
                  
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.85 }}
                    onClick={increaseCounter}
                    disabled={counter >= 50}
                    className="w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 flex items-center justify-center transition-colors disabled:opacity-40 cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <FaPlus className="text-xs" />
                  </motion.button>
                </div>

                <div className="flex items-center gap-3 flex-1">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.01, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddToCart}
                    className="flex-1 py-5 rounded-full bg-black text-white hover:bg-neutral-800 font-mono text-xs font-black uppercase tracking-[0.2em] shadow-[0_15px_35px_rgba(0,0,0,0.22)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.3)] transition-all flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <FaShoppingBag className="text-amber-400 text-sm" />
                    <span>Acquire Piece</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.85 }}
                    onClick={handleAddToWishlist}
                    className={`w-14 h-14 rounded-full border-2 transition-all duration-300 flex items-center justify-center text-xl shrink-0 cursor-pointer shadow-sm ${
                      active
                        ? "border-red-500 bg-red-50 text-red-600 shadow-[0_0_20px_rgba(239,68,68,0.2)]"
                        : "border-neutral-200 bg-white hover:border-black text-neutral-600 hover:text-black"
                    }`}
                    aria-label="Wishlist"
                  >
                    <motion.div animate={{ scale: active ? [1, 1.35, 1] : 1 }} transition={{ duration: 0.3 }}>
                      <FaHeart />
                    </motion.div>
                  </motion.button>
                </div>
              </div>

              <HighlightRow />

              <div className="mt-8 border-t border-neutral-200/80">
                <AccordionItem
                  title="Description & Architectural Fit"
                  isOpen={openAccordion === "desc"}
                  onToggle={() => setOpenAccordion(openAccordion === "desc" ? "" : "desc")}
                  content={
                    <p className="capitalize">
                      {productDetails.description || "Engineered with uncompromising precision, this curation synthesizes minimalist fashion geometry with durable structural components. Tailored in FreshCart Studios to provide a relaxed yet authoritative drape across diverse silhouettes."}
                    </p>
                  }
                />
                <AccordionItem
                  title="Materials & Provenance"
                  isOpen={openAccordion === "materials"}
                  onToggle={() => setOpenAccordion(openAccordion === "materials" ? "" : "materials")}
                  content={
                    <ul className="list-disc list-inside space-y-1.5 font-normal text-neutral-600">
                      <li>100% sustainably harvested organic structural cotton.</li>
                      <li>Architectural aerospace anodized aluminum fasteners and closures.</li>
                      <li>Woven in Madrid Atelier Gallery; tested for enduring acoustic & physical resilience.</li>
                    </ul>
                  }
                />
                <AccordionItem
                  title="Global Dispatch & Telemetry"
                  isOpen={openAccordion === "shipping"}
                  onToggle={() => setOpenAccordion(openAccordion === "shipping" ? "" : "shipping")}
                  content={
                    <p>
                      Expedited priority air freight available to all global metropolitan zones. Regular package arrival is calibrated for 3–4 working days. Real-time GPS telemetry link transmitted immediately upon studio release.
                    </p>
                  }
                />
                <AccordionItem
                  title="Complimentary Exchange Protocol"
                  isOpen={openAccordion === "returns"}
                  onToggle={() => setOpenAccordion(openAccordion === "returns" ? "" : "returns")}
                  content={
                    <p>
                      We extend a 30-day effortless home collection window for any piece required to be exchanged or refunded, provided archival security seals remain intact.
                    </p>
                  }
                />
              </div>
            </div>
          </div>
        </div>

        <DeliveryCards />

        <div id="reviews">
          <RatingsAndReviews avg={productDetails.ratingsAverage || 4.8} count={productDetails.ratingsQuantity || 124} />
        </div>

        <RelatedProducts
          currentId={id}
          currentCategory={productDetails.category}
          onAddToCart={(pid) => {
            addProductToCart(pid).then((res) => {
              if (res) toast.success("Added To Cart", { duration: 3000, position: "top-right" });
              else if (!localStorage.getItem("token")) navigate("/signin");
              else toast.error("Authentication Required", { duration: 3000, position: "top-right" });
            });
          }}
          onToggleWishlist={(pid) => {
            if (wishlistProductsId.includes(pid)) removeProductFromWishlist(pid);
            else addProductToWishlist(pid);
          }}
          wishlistIds={wishlistProductsId}
        />

        <StickyPurchaseBar
          product={productDetails}
          counter={counter}
          onAddToCart={handleAddToCart}
          visible={showStickyBar}
        />
      </div>
    </motion.div>
  );
}
