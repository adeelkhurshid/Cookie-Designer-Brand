import { X, Trash2, Eye, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { Product } from "../types";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlist,
  onRemoveFromWishlist,
  onQuickView,
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#111111]/50 backdrop-blur-sm"
      />

      {/* Drawer Box */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 35, stiffness: 220 }}
        className="relative w-full max-w-md bg-[#F8F6F2] text-[#111111] h-full shadow-2xl flex flex-col z-10 border-l border-[#E8E2DA]"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E8E2DA] flex items-center justify-between">
          <h2 className="font-serif text-lg tracking-wider text-[#111111] uppercase font-light">
            YOUR WISHLIST ({wishlist.length})
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-[#111111] hover:text-[#C7A86D] transition-colors"
            aria-label="Close Wishlist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {wishlist.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 border border-[#E8E2DA] rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.25}
                  stroke="currentColor"
                  className="w-5 h-5 text-[#444444]"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                  />
                </svg>
              </div>
              <h3 className="font-serif text-lg text-[#111111] font-light tracking-wide mb-2">
                No articles saved
              </h3>
              <p className="font-sans text-xs text-[#444444] mb-6 tracking-wide leading-relaxed max-w-xs">
                Browse our collections and tap the heart icon on garments or accessories you wish to preserve.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-[#111111] hover:bg-[#C7A86D] text-xs font-sans text-[#F8F6F2] tracking-widest uppercase transition-colors"
              >
                Start Saving Items
              </button>
            </div>
          ) : (
            wishlist.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 border-b border-[#E8E2DA]/50 pb-6 items-center"
              >
                {/* Item Image */}
                <div className="w-16 h-22 bg-[#EFEAE2] flex-shrink-0 overflow-hidden rounded-sm">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="font-serif text-sm font-light text-[#111111] tracking-wide">
                        {item.name}
                      </h4>
                      <span className="font-sans text-xs font-semibold">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    <p className="font-sans text-[9px] tracking-widest text-[#DDD2C5] uppercase mt-0.5">
                      {item.category}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 mt-3">
                    <button
                      onClick={() => onQuickView(item)}
                      className="text-[10px] font-sans tracking-widest text-[#111111] uppercase hover:text-[#C7A86D] flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </button>
                    <button
                      onClick={() => onRemoveFromWishlist(item)}
                      className="text-[10px] font-sans tracking-widest text-[#444444] uppercase hover:text-red-600 flex items-center gap-1 ml-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
