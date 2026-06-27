import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import QuickViewModal from "./components/QuickViewModal";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import SignatureCollection from "./components/SignatureCollection";
import CampaignStory from "./components/CampaignStory";
import Craftsmanship from "./components/Craftsmanship";
import BoutiqueLocator from "./components/BoutiqueLocator";
import JournalSection from "./components/JournalSection";
import Footer from "./components/Footer";

import { PRODUCTS } from "./data";
import { CartItem, Product, ColorOption } from "./types";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Search, Sparkles } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("cookie_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem("cookie_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Sync state with localStorage
  useEffect(() => {
    localStorage.setItem("cookie_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("cookie_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Scroll to New Arrivals section when discover is clicked
  const handleDiscoverClick = () => {
    const section = document.getElementById("collections-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Select category from featured card
  const handleFeaturedCategorySelect = (category: string) => {
    setActiveCategory(category);
    handleDiscoverClick();
  };

  // Search filter
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setActiveCategory("All");
    const section = document.getElementById("collections-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Clear search filter
  const handleClearSearch = () => {
    setSearchQuery("");
  };

  // Add item to bag drawer
  const handleAddToBag = (product: Product, quantity: number, size: string, color: ColorOption) => {
    const cartItemId = `${product.id}-${size}-${color.name}`;
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === cartItemId);
      if (existing) {
        return prevCart.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [...prevCart, { id: cartItemId, product, quantity, selectedSize: size, selectedColor: color }];
      }
    });
    // Automatically open bag drawer so client receives micro-feedback
    setIsCartOpen(true);
  };

  // Update quantity inside cart
  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  // Remove individual item from cart
  const handleRemoveItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Clear cart on order success
  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist toggle
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prevList) => {
      const exists = prevList.some((p) => p.id === product.id);
      if (exists) {
        return prevList.filter((p) => p.id !== product.id);
      } else {
        return [...prevList, product];
      }
    });
  };

  // Filter products by category and search queries
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#111111] selection:bg-[#DDD2C5]/50 overflow-x-hidden antialiased">
      {/* 1. Transparent Luxury Navbar */}
      <Navbar
        cart={cart}
        wishlist={wishlist}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onSelectCategory={setActiveCategory}
        onSelectProduct={setSelectedProduct}
        activeCategory={activeCategory}
        onSearch={handleSearch}
      />

      {/* 2. Full Screen Editorial Hero */}
      <Hero onDiscoverClick={handleDiscoverClick} />

      {/* 3. Featured Collections Bento */}
      <section className="py-24 bg-[#F8F6F2]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <p className="font-sans text-[10px] tracking-[0.3em] text-[#C7A86D] uppercase mb-3 font-semibold">
              EXPLORE THE HOUSE
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-light tracking-wide text-[#111111]">
              CURATED COLLECTIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card Women */}
            <div
              onClick={() => handleFeaturedCategorySelect("Women")}
              className="group cursor-pointer relative aspect-[4/5] overflow-hidden rounded-sm border border-[#E8E2DA] shadow-md bg-[#EFEAE2]"
            >
              <img
                src="https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&q=80&w=800"
                alt="Women's Collection"
                className="w-full h-full object-cover object-top transition-transform duration-[1800ms] ease-out group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8 text-[#F8F6F2]">
                <h3 className="font-serif text-2xl font-light tracking-wider mb-1">Women</h3>
                <span className="font-sans text-[10px] tracking-[0.2em] text-[#DDD2C5] uppercase inline-flex items-center gap-1.5 hover:text-[#F8F6F2] transition-colors">
                  Explore Wardrobe →
                </span>
              </div>
            </div>

            {/* Card Men */}
            <div
              onClick={() => handleFeaturedCategorySelect("Men")}
              className="group cursor-pointer relative aspect-[4/5] overflow-hidden rounded-sm border border-[#E8E2DA] shadow-md bg-[#EFEAE2]"
            >
              <img
                src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800"
                alt="Men's Collection"
                className="w-full h-full object-cover object-top transition-transform duration-[1800ms] ease-out group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8 text-[#F8F6F2]">
                <h3 className="font-serif text-2xl font-light tracking-wider mb-1">Men</h3>
                <span className="font-sans text-[10px] tracking-[0.2em] text-[#DDD2C5] uppercase inline-flex items-center gap-1.5 hover:text-[#F8F6F2] transition-colors">
                  Explore Tailoring →
                </span>
              </div>
            </div>

            {/* Card Leather Goods */}
            <div
              onClick={() => handleFeaturedCategorySelect("Bags")}
              className="group cursor-pointer relative aspect-[4/5] overflow-hidden rounded-sm border border-[#E8E2DA] shadow-md bg-[#EFEAE2]"
            >
              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800"
                alt="Leather Goods"
                className="w-full h-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8 text-[#F8F6F2]">
                <h3 className="font-serif text-2xl font-light tracking-wider mb-1">Leather Goods</h3>
                <span className="font-sans text-[10px] tracking-[0.2em] text-[#DDD2C5] uppercase inline-flex items-center gap-1.5 hover:text-[#F8F6F2] transition-colors">
                  Explore Carryalls →
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Signature Collection (Trench, Tote storytelling) */}
      <SignatureCollection
        signatureProducts={PRODUCTS}
        onSelectProduct={setSelectedProduct}
      />

      {/* 5. New Arrivals (Master Product Catalog) */}
      <section className="bg-[#F8F6F2] py-24 scroll-mt-24 border-t border-[#E8E2DA]" id="collections-section">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Section Intro */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 border-b border-[#E8E2DA] pb-8">
            <div>
              <span className="font-sans text-[10px] tracking-[0.3em] text-[#C7A86D] uppercase block mb-3 font-semibold">
                THE MAISON SELECTIONS
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-light text-[#111111] tracking-wide">
                NEW ARRIVALS
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 md:gap-3">
              {["All", "Women", "Men", "Bags", "Shoes", "Accessories", "Fragrances"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    handleClearSearch();
                  }}
                  className={`px-4 py-2 text-xs font-sans tracking-widest uppercase transition-all duration-300 rounded-sm ${
                    activeCategory === cat && !searchQuery
                      ? "bg-[#111111] text-[#F8F6F2] font-semibold"
                      : "bg-transparent text-[#444444] hover:text-[#111111] hover:bg-[#EFEAE2]"
                  }`}
                >
                  {cat === "All" ? "VIEW ALL" : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Search indicator banner */}
          {searchQuery && (
            <div className="mb-8 p-4 bg-[#EFEAE2] border border-[#E8E2DA] rounded-sm flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-sans text-[#444444]">
                <Search className="w-4 h-4 text-[#C7A86D]" />
                <span>Showing results for search coordinates: <strong>"{searchQuery}"</strong></span>
              </div>
              <button
                onClick={handleClearSearch}
                className="text-xs font-sans tracking-widest text-[#111111] hover:text-[#C7A86D] uppercase underline underline-offset-4 font-semibold"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-24 bg-[#EFEAE2]/30 border border-dashed border-[#E8E2DA]">
              <div className="w-10 h-10 border border-[#E8E2DA] rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-4 h-4 text-[#444444]" />
              </div>
              <h4 className="font-serif text-lg text-[#111111] font-light mb-1">
                No matching articles located
              </h4>
              <p className="font-sans text-xs text-[#444444] font-light">
                Please refine your search query or select another collection category above.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={(p) => setSelectedProduct(p)}
                  onToggleWishlist={handleToggleWishlist}
                  isWishlisted={wishlist.some((p) => p.id === product.id)}
                  onSelectProduct={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. Campaign Story (Scenic full screen lookbook) */}
      <CampaignStory />

      {/* 7. Craftsmanship (Detailed artisan protocols) */}
      <Craftsmanship />

      {/* 8. Boutique Locator (Store scheduling) */}
      <BoutiqueLocator />

      {/* 9. Journal Section (Maison magazine articles) */}
      <JournalSection />

      {/* 10. Footer (Maison credits & newsletter subscription) */}
      <Footer />

      {/* OVERLAY: Quick View / Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <QuickViewModal
            product={selectedProduct}
            isOpen={true}
            onClose={() => setSelectedProduct(null)}
            onAddToBag={handleAddToBag}
            onToggleWishlist={handleToggleWishlist}
            isWishlisted={wishlist.some((p) => p.id === selectedProduct.id)}
          />
        )}
      </AnimatePresence>

      {/* OVERLAY: Shopping Cart Side Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            isOpen={true}
            onClose={() => setIsCartOpen(false)}
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        )}
      </AnimatePresence>

      {/* OVERLAY: Wishlist Side Drawer */}
      <AnimatePresence>
        {isWishlistOpen && (
          <WishlistDrawer
            isOpen={true}
            onClose={() => setIsWishlistOpen(false)}
            wishlist={wishlist}
            onRemoveFromWishlist={handleToggleWishlist}
            onQuickView={(p) => {
              setIsWishlistOpen(false);
              setSelectedProduct(p);
            }}
          />
        )}
      </AnimatePresence>
      
      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}
