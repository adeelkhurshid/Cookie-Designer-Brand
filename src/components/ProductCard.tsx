import React, { useState } from "react";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onSelectProduct: (product: Product) => void;
}

export default function ProductCard({
  product,
  onQuickView,
  onToggleWishlist,
  isWishlisted,
  onSelectProduct,
}: ProductCardProps): React.JSX.Element {
  const [isHovered, setIsHovered] = useState(false);

  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <div
      className="group relative flex flex-col justify-between overflow-hidden cursor-pointer pb-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelectProduct(product)}
      id={`product-card-${product.id}`}
    >
      {/* Product Image Area */}
      <div className="relative w-full aspect-[3/4] bg-[#EFEAE2] overflow-hidden mb-4">
        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.isSignature && (
            <span className="bg-[#111111] text-[#F8F6F2] font-sans text-[8px] tracking-[0.25em] uppercase px-2 py-1 font-semibold">
              SIGNATURE
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#C7A86D] text-[#F8F6F2] font-sans text-[8px] tracking-[0.25em] uppercase px-2 py-1 font-semibold">
              NEW IN
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-[#F8F6F2]/90 backdrop-blur-sm shadow-sm text-[#111111] hover:text-[#C7A86D] transition-colors hover:scale-105 active:scale-95 duration-300"
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          aria-label="Wishlist toggle"
        >
          <Heart
            className={`w-4 h-4 stroke-[1.5] ${
              isWishlisted ? "fill-[#C7A86D] text-[#C7A86D]" : ""
            }`}
          />
        </button>

        {/* Dual Image Crossfade */}
        <div className="w-full h-full relative">
          <img
            src={product.images[0]}
            alt={product.name}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[1500ms] ease-out ${
              isHovered && product.images[1] ? "opacity-0 scale-[1.03]" : "opacity-100 scale-100"
            }`}
            referrerPolicy="no-referrer"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[1500ms] ease-out ${
                isHovered ? "opacity-100 scale-100" : "opacity-0 scale-[0.98]"
              }`}
              referrerPolicy="no-referrer"
            />
          )}
        </div>

        {/* Floating Quick Action Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111111]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex justify-center pb-6 gap-3 z-15">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="px-4 py-2.5 bg-[#F8F6F2] hover:bg-[#111111] hover:text-[#F8F6F2] text-[#111111] text-[10px] font-sans tracking-widest uppercase flex items-center gap-2 font-medium transition-colors shadow-lg"
          >
            <Eye className="w-3.5 h-3.5 stroke-[1.5]" />
            Quick View
          </motion.button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="px-1 text-left flex flex-col gap-1">
        <div className="flex items-start justify-between">
          <p className="font-serif text-sm text-[#111111] font-light tracking-wide group-hover:text-[#C7A86D] transition-colors duration-300">
            {product.name}
          </p>
          <span className="font-sans text-xs text-[#111111] font-medium tracking-wide">
            {formattedPrice}
          </span>
        </div>
        <p className="font-sans text-[10px] tracking-widest text-[#444444]/70 uppercase">
          {product.category}
        </p>
      </div>
    </div>
  );
}
