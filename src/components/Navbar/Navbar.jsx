import React, { useContext, useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { authContext } from "../../context/AuthContext";
import { cartContext } from "../../context/CartContext";
import { wishlistContext } from "../../context/WishlistContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaHeart, 
  FaUser, 
  FaBoxOpen, 
  FaCog, 
  FaSignOutAlt, 
  FaBars, 
  FaTimes, 
  FaSearch, 
  FaCompass 
} from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";


const Logo = ({ onClick, isTransparent }) => (
  <motion.div 
    onClick={onClick}
    className="flex items-center gap-1.5 cursor-pointer group select-none py-0.5"
    whileHover={{ opacity: 0.85 }}
    whileTap={{ scale: 0.98 }}
  >
    <div className="flex flex-col">
      <span className={`text-xl sm:text-2xl font-serif font-extrabold tracking-[0.28em] leading-none transition-colors duration-300 ${
        isTransparent ? "text-white" : "text-[#111111]"
      }`}>
        VELORA<span className="text-[#E8DCCF]">.</span>
      </span>
      <span className={`text-[8px] font-sans uppercase tracking-[0.38em] mt-1 font-bold transition-colors duration-300 ${
        isTransparent ? "text-neutral-300" : "text-neutral-500"
      }`}>
        Luxury Fashion
      </span>
    </div>
  </motion.div>
);


const NavItem = ({ item, isActive, onClick, hoveredIndex, setHoveredIndex, idx, isTransparent }) => {
  const isHovered = hoveredIndex === idx;

  return (
    <motion.li
      onMouseEnter={() => setHoveredIndex(idx)}
      onMouseLeave={() => setHoveredIndex(null)}
      className="relative"
      whileTap={{ scale: 0.96 }}
    >
      <a
        href={item.to}
        onClick={(e) => onClick(e, item)}
        className={`relative block px-4 py-2 text-sm font-medium transition-colors duration-200 z-10 ${
          isActive 
            ? (isTransparent ? "text-white font-bold" : "text-black font-semibold") 
            : (isTransparent ? "text-neutral-200/80 hover:text-white" : "text-neutral-600 hover:text-black")
        }`}
        aria-current={isActive ? "page" : undefined}
      >
        {item.name}
        
        {isActive && (
          <motion.span 
            layoutId="activeDot"
            className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
              isTransparent ? "bg-white" : "bg-black"
            }`}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </a>

      <AnimatePresence>
        {isHovered && (
          <motion.span
            layoutId="hoverPill"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className={`absolute inset-0 rounded-full -z-0 border ${
              isTransparent ? "bg-white/15 border-white/20" : "bg-neutral-100/80 border-neutral-200/40"
            }`}
          />
        )}
      </AnimatePresence>
    </motion.li>
  );
};


const IconButton = ({ icon: Icon, badgeCount, onClick, label, active, badgeColor = "bg-black", isTransparent }) => (
  <motion.button
    onClick={onClick}
    whileHover={{ scale: 1.07 }}
    whileTap={{ scale: 0.94 }}
    aria-label={label}
    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 relative cursor-pointer border shadow-xs ${
      active 
        ? (isTransparent ? "bg-white text-black border-white" : "bg-black text-white border-black") 
        : (isTransparent ? "bg-white/15 text-white border-white/25 hover:bg-white hover:text-black" : "bg-neutral-100/80 text-neutral-700 hover:bg-black hover:text-white border-neutral-200/60")
    }`}
  >
    <Icon className="text-base" />
    
    <AnimatePresence>
      {badgeCount > 0 && (
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 25 }}
          className={`absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 ${
            isTransparent && badgeColor === "bg-black" ? "bg-[#E8DCCF] text-neutral-900" : badgeColor
          } text-white text-[10px] font-extrabold rounded-full flex items-center justify-center border-2 border-white shadow-sm`}
        >
          {badgeCount > 99 ? "99+" : badgeCount}
        </motion.span>
      )}
    </AnimatePresence>
  </motion.button>
);


const SearchPill = ({ onSearchClick, isTransparent }) => (
  <motion.div
    onClick={onSearchClick}
    whileHover={{ scale: 1.02, borderColor: isTransparent ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.3)" }}
    whileTap={{ scale: 0.98 }}
    className={`hidden md:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs font-medium transition-all duration-200 cursor-pointer shadow-2xs select-none ${
      isTransparent 
        ? "bg-white/15 hover:bg-white/25 text-white border-white/30" 
        : "bg-neutral-100/70 hover:bg-neutral-100 text-neutral-500 border-neutral-200/80"
    }`}
    title="Search store catalog"
  >
    <FaSearch className={isTransparent ? "text-white/70 text-xs" : "text-neutral-400 text-xs"} />
    <span className="tracking-wide">Search items...</span>
    <span className={`ml-1 px-1.5 py-0.5 text-[9px] font-mono rounded border shadow-2xs uppercase tracking-wider ${
      isTransparent ? "bg-white text-neutral-900 border-transparent" : "bg-white text-neutral-500 border-neutral-200/80"
    }`}>
      ⌘K
    </span>
  </motion.div>
);


export default function Navbar() {
  const navItems = [
    { name: "Home", to: "/", type: "route" },
    { name: "Collection", to: "/allProducts", type: "route" },
    { name: "Featured", to: "#featuredProducts", type: "anchor", section: "featuredProducts" },
    { name: "Contact", to: "#contactUs", type: "anchor", section: "contactUs" },
  ];

  const authCtx = useContext(authContext);
  const userToken = authCtx?.userToken;
  const setuserToken = authCtx?.setuserToken;
  const setIsSignUp = authCtx?.setIsSignUp;

  const cartCtx = useContext(cartContext);
  const numOfCartItems = cartCtx?.numOfCartItems || 0;
  const getUserCart = cartCtx?.getUserCart;

  const wishlistCtx = useContext(wishlistContext);
  const wishlistProductsId = wishlistCtx?.wishlistProductsId || [];
  const numOfWishlistItems = wishlistCtx?.numOfWishlistItems || wishlistProductsId.length || 0;
  const getUserWishlist = wishlistCtx?.getUserWishlist;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredNavIndex, setHoveredNavIndex] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const isTransparent = location.pathname === "/" && !isScrolled;

  useEffect(() => {
    if (userToken) {
      if (getUserCart) getUserCart();
      if (getUserWishlist) getUserWishlist();
    }
  }, [userToken]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    if (item.type === "anchor") {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.getElementById(item.section)?.scrollIntoView({ behavior: "smooth" });
        }, 150);
      } else {
        document.getElementById(item.section)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(item.to);
    }
  };

  function logout() {
    localStorage.removeItem("token");
    if (setuserToken) setuserToken(null);
    setIsMenuOpen(false);
    navigate("/signin");
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 w-full z-50 flex justify-center px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none transition-all duration-300">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto w-full max-w-[1280px] lg:w-[84%] transition-all duration-500 ease-out rounded-full border px-5 sm:px-8 flex items-center justify-between ${
            isScrolled
              ? "py-2.5 bg-white/95 backdrop-blur-2xl border-neutral-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
              : isTransparent
              ? "py-3.5 bg-transparent border-white/20 sm:border-white/15 shadow-none backdrop-blur-none"
              : "py-3.5 bg-white/60 backdrop-blur-md border-neutral-200/50 shadow-[0_4px_20px_rgb(0,0,0,0.04)]"
          }`}
        >
          <Logo onClick={() => navigate("/")} isTransparent={isTransparent} />

          <ul className="hidden lg:flex items-center space-x-1 relative">
            {navItems.map((item, idx) => {
              const isActive = 
                item.type === "route" 
                  ? (item.to === "/" ? location.pathname === "/" : location.pathname.startsWith(item.to))
                  : false;

              return (
                <NavItem
                  key={item.name}
                  item={item}
                  isActive={isActive}
                  onClick={handleNavClick}
                  hoveredIndex={hoveredNavIndex}
                  setHoveredIndex={setHoveredNavIndex}
                  idx={idx}
                  isTransparent={isTransparent}
                />
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <SearchPill onSearchClick={() => navigate("/allProducts")} isTransparent={isTransparent} />

            {userToken ? (
              <div className="flex items-center gap-2 sm:gap-2.5 relative">
                <IconButton
                  icon={FaHeart}
                  badgeCount={numOfWishlistItems}
                  onClick={() => navigate("/wishlist")}
                  label="View Wishlist"
                  badgeColor="bg-neutral-800"
                  active={location.pathname === "/wishlist"}
                  isTransparent={isTransparent}
                />

                <IconButton
                  icon={FaCartShopping}
                  badgeCount={numOfCartItems}
                  onClick={() => navigate("/cart")}
                  label="View Shopping Cart"
                  active={location.pathname === "/cart"}
                  isTransparent={isTransparent}
                />

                <div className="relative ml-1">
                  <motion.button
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Open User Account Menu"
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer focus:outline-none shadow-sm ${
                      isTransparent 
                        ? "bg-white text-black border border-white/40 hover:bg-neutral-200"
                        : "bg-black text-white border-2 border-neutral-100 hover:bg-neutral-800"
                    }`}
                  >
                    <FaUser className="text-sm" />
                  </motion.button>

                  <AnimatePresence>
                    {isMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute right-0 mt-3 w-60 bg-white/95 backdrop-blur-2xl rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-neutral-200/80 overflow-hidden z-50 p-2 text-neutral-800"
                      >
                        <div className="px-3.5 py-2.5 bg-neutral-50/80 rounded-xl mb-1.5 border border-neutral-100">
                          <p className="text-[11px] uppercase tracking-wider font-bold text-neutral-400">
                            Authenticated Shopper
                          </p>
                          <p className="text-sm font-semibold text-neutral-900 truncate">
                            VELORA Member
                          </p>
                        </div>

                        <ul className="space-y-0.5 font-medium text-sm">
                          <li>
                            <NavLink
                              to="/settings"
                              className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-neutral-100/80 text-neutral-700 hover:text-black transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              <FaCog className="text-neutral-400 text-base" />
                              User Settings
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/orders"
                              className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-neutral-100/80 text-neutral-700 hover:text-black transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              <FaBoxOpen className="text-neutral-400 text-base" />
                              My Orders
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/allProducts"
                              className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-neutral-100/80 text-neutral-700 hover:text-black transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              <FaCompass className="text-neutral-400 text-base" />
                              Explore Catalog
                            </NavLink>
                          </li>
                        </ul>

                        <div className="h-px bg-neutral-200/70 my-1.5 mx-1" />
                        
                        <button
                          onClick={logout}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-red-600 hover:bg-red-50 font-semibold text-sm transition-colors text-left cursor-pointer"
                        >
                          <FaSignOutAlt className="text-red-500 text-base" />
                          Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    if (setIsSignUp) setIsSignUp(false);
                    navigate("/signin");
                  }}
                  className={`px-4 py-2 rounded-full border text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                    isTransparent
                      ? "border-white/80 text-white hover:bg-white hover:text-black"
                      : "border-neutral-300 hover:border-black text-neutral-800 hover:bg-black hover:text-white"
                  }`}
                >
                  Login
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.04, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    if (setIsSignUp) setIsSignUp(true);
                    navigate("/signup");
                  }}
                  className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer border ${
                    isTransparent
                      ? "bg-white text-black hover:bg-neutral-200 border-white"
                      : "bg-black text-white hover:bg-neutral-800 border-transparent"
                  }`}
                >
                  Sign Up
                </motion.button>
              </div>
            )}

            <div className="lg:hidden flex items-center ml-1">
              <motion.button
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle Navigation Menu"
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isTransparent
                    ? "bg-white/20 text-white border border-white/30 hover:bg-white/30"
                    : "bg-neutral-100 hover:bg-neutral-200 text-neutral-800"
                }`}
              >
                {isMobileMenuOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
              </motion.button>
            </div>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed top-20 left-4 right-4 sm:left-6 sm:right-6 lg:hidden bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.18)] border border-neutral-200/80 p-6 z-40"
          >
            <div 
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigate("/allProducts");
              }}
              className="flex items-center gap-3 px-4 py-3 bg-neutral-100 rounded-2xl text-neutral-500 mb-6 cursor-pointer border border-neutral-200/60 font-medium text-sm"
            >
              <FaSearch className="text-neutral-400" />
              <span>Search storefront catalog...</span>
            </div>

            <ul className="space-y-2 mb-6">
              {navItems.map((item) => {
                const isActive = item.type === "route" ? location.pathname === item.to : false;
                return (
                  <li key={item.name}>
                    <a
                      href={item.to}
                      onClick={(e) => {
                        handleNavClick(e, item);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex items-center justify-between px-5 py-3.5 rounded-2xl font-bold text-base transition-all ${
                        isActive
                          ? "bg-black text-white shadow-md"
                          : "bg-neutral-50 hover:bg-neutral-100 text-neutral-800 border border-neutral-200/40"
                      }`}
                    >
                      <span>{item.name}</span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-[#E8DCCF]" />}
                    </a>
                  </li>
                );
              })}
            </ul>

            {userToken && (
              <div className="pt-4 border-t border-neutral-200/80 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate("/settings");
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl bg-neutral-50 text-neutral-700 font-semibold hover:bg-neutral-100 transition-colors"
                >
                  <FaCog className="text-neutral-500" />
                  User Account & Settings
                </button>
                <button
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow-sm transition-colors mt-2"
                >
                  <FaSignOutAlt />
                  Sign Out
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
