import { useState } from "react";
import { X, Heart, Plus, Minus, Check } from "lucide-react";
import { motion } from "motion/react";
import { Product, ColorOption } from "../types";

interface QuickViewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onAddToBag: (product: Product, quantity: number, size: string, color: ColorOption) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export default function QuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToBag,
  onToggleWishlist,
  isWishlisted,
}: QuickViewModalProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState(false);

  if (!isOpen) return null;

  const handleQuantityChange = (type: "inc" | "dec") => {
    if (type === "inc") {
      setQuantity((prev) => prev + 1);
    } else if (type === "dec" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddSubmit = () => {
    onAddToBag(product, quantity, selectedSize, selectedColor);
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
      onClose();
    }, 1500);
  };

  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#111111]/60 backdrop-blur-md"
      />

      {/* Modal Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-4xl bg-[#F8F6F2] text-[#111111] overflow-hidden max-h-[90vh] flex flex-col md:flex-row shadow-2xl rounded-sm border border-[#E8E2DA]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 text-[#111111] hover:text-[#C7A86D] transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-6 h-6 stroke-[1.25]" />
        </button>

        {/* LEFT COLUMN: Gallery */}
        <div className="w-full md:w-1/2 flex flex-col bg-[#EFEAE2] p-6 justify-center">
          <div className="relative aspect-[3/4] overflow-hidden mb-4 rounded-sm">
            <img
              src={product.images[selectedImageIndex]}
              alt={product.name}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-2 justify-center">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-14 h-18 bg-[#DDD2C5] rounded-sm overflow-hidden transition-all duration-300 ${
                    selectedImageIndex === idx ? "ring-1 ring-[#111111] scale-102" : "opacity-60"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Interactive Form */}
        <div className="w-full md:w-1/2 p-8 md:p-10 overflow-y-auto flex flex-col justify-between">
          <div>
            <span className="font-sans text-[10px] tracking-[0.2em] text-[#444444] uppercase mb-1 block">
              {product.category} Collection
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-light text-[#111111] mb-2 leading-tight">
              {product.name}
            </h2>
            <div className="font-sans text-lg text-[#111111] font-semibold mb-6">
              {formattedPrice}
            </div>

            <p className="font-sans text-xs md:text-sm text-[#444444] font-light tracking-wide leading-relaxed mb-6 border-b border-[#E8E2DA] pb-6">
              {product.description}
            </p>

            {/* Colors Option Selection */}
            {product.colors.length > 0 && (
              <div className="mb-6">
                <span className="font-sans text-[10px] tracking-widest text-[#444444] uppercase block mb-3">
                  Color: <span className="text-[#111111] font-semibold font-sans">{selectedColor.name}</span>
                </span>
                <div className="flex gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                        selectedColor.name === color.name
                          ? "border-[#111111] ring-2 ring-[#C7A86D]"
                          : "border-[#E8E2DA] hover:border-[#111111]"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColor.name === color.name && (
                        <div
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: color.hex === "#111111" ? "#F8F6F2" : "#111111" }}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes Option Selection */}
            {product.sizes.length > 0 && (
              <div className="mb-6">
                <span className="font-sans text-[10px] tracking-widest text-[#444444] uppercase block mb-3">
                  Select Size: <span className="text-[#111111] font-semibold">{selectedSize}</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-xs font-sans tracking-wide border transition-all ${
                        selectedSize === size
                          ? "border-[#111111] bg-[#111111] text-[#F8F6F2]"
                          : "border-[#E8E2DA] bg-transparent text-[#444444] hover:border-[#111111] hover:text-[#111111]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Product Specific Highlights */}
            {product.details && (
              <div className="mb-8 bg-[#EFEAE2]/50 p-4 border border-[#E8E2DA] rounded-sm">
                <span className="font-sans text-[10px] tracking-widest text-[#444444] uppercase block mb-2 font-semibold">
                  Maison Specifications
                </span>
                <ul className="list-disc pl-4 text-[10px] md:text-xs text-[#444444] font-light space-y-1.5 font-sans leading-relaxed">
                  {product.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Bottom Action Area */}
          <div className="border-t border-[#E8E2DA] pt-6 flex flex-col sm:flex-row gap-4 items-center">
            {/* Quantity Selector */}
            <div className="flex items-center border border-[#E8E2DA] h-12">
              <button
                onClick={() => handleQuantityChange("dec")}
                className="w-12 h-full flex items-center justify-center text-[#444444] hover:text-[#111111] transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-12 text-center font-sans font-medium text-xs">
                {quantity}
              </span>
              <button
                onClick={() => handleQuantityChange("inc")}
                className="w-12 h-full flex items-center justify-center text-[#444444] hover:text-[#111111] transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Add to Bag CTA */}
            <button
              onClick={handleAddSubmit}
              disabled={addedMessage}
              className={`flex-1 h-12 text-xs font-sans tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                addedMessage
                  ? "bg-[#C7A86D] text-[#F8F6F2]"
                  : "bg-[#111111] text-[#F8F6F2] hover:bg-[#C7A86D]"
              }`}
            >
              {addedMessage ? (
                <>
                  <Check className="w-4 h-4" /> Added to Bag
                </>
              ) : (
                "Add to Bag"
              )}
            </button>

            {/* Favorite Toggle */}
            <button
              onClick={() => onToggleWishlist(product)}
              className="p-3 border border-[#E8E2DA] hover:border-[#111111] text-[#111111] hover:text-[#C7A86D] transition-all h-12 w-12 flex items-center justify-center"
              aria-label="Add product to Wishlist"
            >
              <Heart className={`w-4 h-4 stroke-[1.5] ${isWishlisted ? "fill-[#C7A86D] text-[#C7A86D]" : ""}`} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
