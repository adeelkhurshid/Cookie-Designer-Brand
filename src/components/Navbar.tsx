import React, { useState, useEffect } from "react";
import { Search, ShoppingBag, Heart, User, X, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem, Product } from "../types";

interface NavbarProps {
  cart: CartItem[];
  wishlist: Product[];
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onSelectCategory: (category: string) => void;
  onSelectProduct: (product: Product) => void;
  activeCategory: string;
  onSearch: (query: string) => void;
}

export default function Navbar({
  cart,
  wishlist,
  onOpenCart,
  onOpenWishlist,
  onSelectCategory,
  onSelectProduct,
  activeCategory,
  onSearch,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const categories = [
    { name: "All", label: "Collections" },
    { name: "Women", label: "Women" },
    { name: "Men", label: "Men" },
    { name: "Bags", label: "Leather Goods" },
    { name: "Shoes", label: "Footwear" },
    { name: "Accessories", label: "Accessories" },
    { name: "Fragrances", label: "Fragrance" },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setIsSearchOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? "bg-[#F8F6F2]/95 backdrop-blur-md shadow-sm border-b border-[#E8E2DA] py-4"
            : "bg-transparent py-6"
        }`}
        id="cookie-navbar"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* LEFT: Categories Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => {
                  onSelectCategory(cat.name);
                  // Scroll to collections section
                  const section = document.getElementById("collections-section");
                  if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className={`font-sans text-xs tracking-[0.2em] uppercase transition-colors duration-300 relative py-1 ${
                  activeCategory === cat.name
                    ? "text-[#111111] font-semibold"
                    : "text-[#444444] hover:text-[#111111]"
                }`}
              >
                {cat.label}
                {activeCategory === cat.name && (
                  <motion.span
                    layoutId="activeCategoryUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#111111]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* MOBILE LEFT: Burger Menu */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-[#111111] hover:text-[#C7A86D] transition-colors p-1"
            aria-label="Toggle Menu"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`h-[1px] bg-current transition-all duration-300 ${isMobileMenuOpen ? "transform rotate-45 translate-y-1.5" : ""}`} />
              <span className={`h-[1px] bg-current transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`h-[1px] bg-current transition-all duration-300 ${isMobileMenuOpen ? "transform -rotate-45 -translate-y-1.5" : ""}`} />
            </div>
          </button>

          {/* CENTER: Logo Brand */}
          <div className="text-center">
            <button
              onClick={() => onSelectCategory("All")}
              className="group flex flex-col items-center select-none cursor-pointer"
            >
              <span className="font-sans text-2xl md:text-3xl font-extralight tracking-[0.4em] text-[#111111] transition-all duration-300 group-hover:tracking-[0.52em]">
                COOKIE
              </span>
              <span className="font-sans text-[7px] tracking-[0.6em] text-[#444444] uppercase mt-1">
                Paris - Milan - New York
              </span>
            </button>
          </div>

          {/* RIGHT: Actions */}
          <div className="flex items-center space-x-4 md:space-x-6">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-[#111111] hover:text-[#C7A86D] transition-colors p-1"
              title="Search"
              aria-label="Search"
            >
              <Search className="w-5 h-5 stroke-[1.25]" />
            </button>

            {/* Store Locator Shortcut */}
            <button
              onClick={() => {
                const locator = document.getElementById("boutique-locator");
                if (locator) {
                  locator.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="hidden sm:inline-flex text-[#111111] hover:text-[#C7A86D] transition-colors p-1"
              title="Our Boutiques"
              aria-label="Store Locator"
            >
              <MapPin className="w-5 h-5 stroke-[1.25]" />
            </button>

            {/* Wishlist */}
            <button
              onClick={onOpenWishlist}
              className="relative text-[#111111] hover:text-[#C7A86D] transition-colors p-1"
              title="Wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 stroke-[1.25]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C7A86D] text-[#F8F6F2] font-sans text-[9px] rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag */}
            <button
              onClick={onOpenCart}
              className="relative text-[#111111] hover:text-[#C7A86D] transition-colors p-1"
              title="Shopping Bag"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.25]" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#111111] text-[#F8F6F2] font-sans text-[9px] rounded-full flex items-center justify-center font-bold">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* SEARCH OVERLAY */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[#F8F6F2]/98 backdrop-blur-lg z-50 flex items-center justify-center p-6"
          >
            <button
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-8 right-8 text-[#111111] hover:text-[#C7A86D] p-2"
              aria-label="Close Search"
            >
              <X className="w-8 h-8 stroke-[1.25]" />
            </button>

            <div className="w-full max-w-2xl text-center">
              <h2 className="font-serif text-3xl md:text-4xl text-[#111111] mb-8 font-light tracking-wide">
                SEARCH THE WORLD OF COOKIE
              </h2>
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-b border-[#E8E2DA] focus:border-[#C7A86D] py-4 text-xl md:text-2xl text-[#111111] placeholder-[#DDD2C5] focus:outline-none text-center tracking-wider transition-colors font-sans"
                  autoFocus
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-[#111111] hover:text-[#C7A86D] transition-colors"
                >
                  <Search className="w-6 h-6 stroke-[1.5]" />
                </button>
              </form>
              <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs tracking-wider text-[#444444] uppercase">
                <span className="text-[#DDD2C5]">Suggestions:</span>
                {["Trench", "Tote Bag", "Cashmere", "Fragrance", "Loafer"].map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => {
                      setSearchQuery(word);
                      onSearch(word);
                      setIsSearchOpen(false);
                    }}
                    className="hover:text-[#111111] underline underline-offset-4 decoration-[#E8E2DA]"
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE NAV MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-full max-w-sm bg-[#F8F6F2] shadow-2xl z-50 p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-12">
                <span className="font-sans text-xl font-extralight tracking-[0.3em] text-[#111111]">
                  COOKIE
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 text-[#111111]"
                  aria-label="Close Menu"
                >
                  <X className="w-6 h-6 stroke-[1.25]" />
                </button>
              </div>

              <nav className="flex flex-col space-y-6">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => {
                      onSelectCategory(cat.name);
                      setIsMobileMenuOpen(false);
                      const section = document.getElementById("collections-section");
                      if (section) {
                        section.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className={`text-left font-sans text-sm tracking-[0.2em] uppercase transition-colors py-1 ${
                      activeCategory === cat.name
                        ? "text-[#C7A86D] font-bold"
                        : "text-[#111111] hover:text-[#C7A86D]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="border-t border-[#E8E2DA] pt-8 space-y-4">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  const locator = document.getElementById("boutique-locator");
                  if (locator) locator.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center space-x-3 text-xs tracking-wider text-[#444444] uppercase hover:text-[#111111]"
              >
                <MapPin className="w-4 h-4 stroke-[1.25]" />
                <span>Store Finder</span>
              </button>
              <div className="text-[10px] tracking-widest text-[#DDD2C5] uppercase">
                © {new Date().getFullYear()} COOKIE Luxury House
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
