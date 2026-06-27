import { useState } from "react";
import { X, Plus, Minus, Trash2, ArrowRight, CreditCard, Sparkles, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem, ColorOption } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "shipping" | "payment" | "success">("cart");
  const [shippingInfo, setShippingInfo] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
  });
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingCost = subtotal > 1500 ? 0 : 75; // free over $1,500
  const tax = subtotal * 0.085; // 8.5%
  const total = subtotal + shippingCost + tax;

  const handleNextStep = () => {
    if (checkoutStep === "cart") {
      setCheckoutStep("shipping");
    } else if (checkoutStep === "shipping") {
      // Basic validation
      if (!shippingInfo.name || !shippingInfo.email || !shippingInfo.address) {
        alert("Please provide the required contact and shipping details.");
        return;
      }
      setCheckoutStep("payment");
    } else if (checkoutStep === "payment") {
      if (!paymentInfo.cardNumber || !paymentInfo.expiry || !paymentInfo.cvv) {
        alert("Please complete credit card parameters to authenticate.");
        return;
      }
      setCheckoutStep("success");
    }
  };

  const handleOrderReset = () => {
    onClearCart();
    setCheckoutStep("cart");
    setShippingInfo({ name: "", email: "", address: "", city: "", zip: "" });
    setPaymentInfo({ cardNumber: "", expiry: "", cvv: "" });
    onClose();
  };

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

      {/* Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 35, stiffness: 220 }}
        className="relative w-full max-w-lg bg-[#F8F6F2] text-[#111111] h-full shadow-2xl flex flex-col z-10 border-l border-[#E8E2DA]"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#E8E2DA] flex items-center justify-between">
          <h2 className="font-serif text-lg tracking-wider text-[#111111] uppercase font-light">
            {checkoutStep === "cart" && `SHOPPING BAG (${cart.length})`}
            {checkoutStep === "shipping" && "SHIPPING DETAILS"}
            {checkoutStep === "payment" && "SECURE PAYMENT"}
            {checkoutStep === "success" && "ORDER CONFIRMED"}
          </h2>
          <button
            onClick={onClose}
            className="p-1 text-[#111111] hover:text-[#C7A86D] transition-colors"
            aria-label="Close Shopping Bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: CART LIST */}
        {checkoutStep === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 border border-[#E8E2DA] rounded-full flex items-center justify-center mb-4">
                    <ShoppingBagIcon className="w-5 h-5 text-[#444444]" />
                  </div>
                  <h3 className="font-serif text-lg text-[#111111] font-light tracking-wide mb-2">
                    Your bag is empty
                  </h3>
                  <p className="font-sans text-xs text-[#444444] mb-6 tracking-wide">
                    Explore our collection and discover curated garments, bags and fine accessories.
                  </p>
                  <button
                    onClick={onClose}
                    className="px-6 py-3 bg-[#111111] hover:bg-[#C7A86D] text-xs font-sans text-[#F8F6F2] tracking-widest uppercase transition-colors"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 border-b border-[#E8E2DA]/50 pb-6"
                  >
                    {/* Item Image */}
                    <div className="w-20 h-26 bg-[#EFEAE2] flex-shrink-0 overflow-hidden rounded-sm">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-sm font-light text-[#111111] tracking-wide max-w-[200px]">
                            {item.product.name}
                          </h4>
                          <span className="font-sans text-xs font-semibold">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                        <p className="font-sans text-[10px] tracking-widest text-[#DDD2C5] uppercase mt-0.5">
                          {item.product.category}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[10px] tracking-wide text-[#444444] font-sans">
                          {item.selectedSize && (
                            <span className="flex items-center gap-1.5">
                              Size: <strong className="text-[#111111]">{item.selectedSize}</strong>
                            </span>
                          )}
                          <span className="flex items-center gap-1.5">
                            Color:
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-[#E8E2DA]"
                              style={{ backgroundColor: item.selectedColor.hex }}
                              title={item.selectedColor.name}
                            />
                            <strong className="text-[#111111]">{item.selectedColor.name}</strong>
                          </span>
                        </div>
                      </div>

                      {/* Quantity Toggler and Deletion */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-[#E8E2DA] h-8">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="w-8 h-full flex items-center justify-center text-[#444444] hover:text-[#111111]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center font-sans text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="w-8 h-full flex items-center justify-center text-[#444444] hover:text-[#111111]"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#444444] hover:text-[#C7A86D] transition-colors p-1"
                          title="Remove item"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4 stroke-[1.25]" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-[#EFEAE2] border-t border-[#E8E2DA]">
                {/* Cost summary table */}
                <div className="space-y-2 mb-6 font-sans text-xs text-[#444444]">
                  <div className="flex justify-between">
                    <span className="tracking-wide">Bag Subtotal</span>
                    <span className="font-semibold text-[#111111]">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="tracking-wide">Express Boutique Delivery</span>
                    <span>{shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost)}</span>
                  </div>
                  <div className="flex justify-between text-[#111111] font-semibold text-sm pt-2 border-t border-[#E8E2DA]">
                    <span className="tracking-wider uppercase">Estimated Total</span>
                    <span>{formatPrice(subtotal + shippingCost)}</span>
                  </div>
                </div>

                <button
                  onClick={handleNextStep}
                  className="w-full h-12 bg-[#111111] hover:bg-[#C7A86D] text-[#F8F6F2] font-sans text-xs tracking-[0.25em] uppercase flex items-center justify-center gap-2 transition-all font-semibold"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}

        {/* STEP 2: SHIPPING INFO */}
        {checkoutStep === "shipping" && (
          <div className="flex-1 flex flex-col justify-between overflow-y-auto p-6">
            <div className="space-y-4">
              <p className="font-sans text-xs text-[#444444] leading-relaxed mb-4">
                Please enter your shipping coordinates. Delivery takes 2-4 business days worldwide in signature COOKIE® box wrap.
              </p>

              <div>
                <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={shippingInfo.name}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, name: e.target.value })}
                  placeholder="Charlotte Dubois"
                  className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={shippingInfo.email}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                  placeholder="charlotte@example.com"
                  className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                  Destination Address *
                </label>
                <input
                  type="text"
                  required
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                  placeholder="Rue du Faubourg Saint-Honoré 24"
                  className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingInfo.city}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                    placeholder="Paris"
                    className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                    ZIP/Postal Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingInfo.zip}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, zip: e.target.value })}
                    placeholder="75008"
                    className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-[#E8E2DA] pt-6 flex gap-3">
              <button
                onClick={() => setCheckoutStep("cart")}
                className="flex-1 py-3 border border-[#E8E2DA] hover:border-[#111111] text-[#111111] text-xs font-sans tracking-widest uppercase transition-all"
              >
                Back to Bag
              </button>
              <button
                onClick={handleNextStep}
                className="flex-1 py-3 bg-[#111111] hover:bg-[#C7A86D] text-[#F8F6F2] text-xs font-sans tracking-widest uppercase transition-all font-semibold"
              >
                Next Step
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: PAYMENT DETAILS */}
        {checkoutStep === "payment" && (
          <div className="flex-1 flex flex-col justify-between overflow-y-auto p-6">
            <div className="space-y-5">
              <div className="bg-[#EFEAE2] p-4 border border-[#E8E2DA] rounded-sm flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-sans">
                  <CreditCard className="w-4 h-4 text-[#C7A86D]" />
                  <span>Subtotal + Express Shipping:</span>
                </div>
                <span className="font-semibold font-sans text-sm">{formatPrice(total)}</span>
              </div>

              <div>
                <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                  Card Number *
                </label>
                <input
                  type="text"
                  required
                  value={paymentInfo.cardNumber}
                  onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
                  placeholder="4111 2222 3333 4444"
                  className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                    Expiration (MM/YY) *
                  </label>
                  <input
                    type="text"
                    required
                    value={paymentInfo.expiry}
                    onChange={(e) => setPaymentInfo({ ...paymentInfo, expiry: e.target.value })}
                    placeholder="12/28"
                    className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                    CVV *
                  </label>
                  <input
                    type="text"
                    required
                    value={paymentInfo.cvv}
                    onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })}
                    placeholder="382"
                    className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-colors"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8E2DA] space-y-1.5 text-[10px] text-[#444444] font-sans">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Express Courier delivery</span>
                  <span>{shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Sartorial Duty Tax (8.5%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-[#111111] font-semibold text-xs pt-1">
                  <span>Total Order Value</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E8E2DA] pt-6 flex gap-3">
              <button
                onClick={() => setCheckoutStep("shipping")}
                className="flex-1 py-3 border border-[#E8E2DA] hover:border-[#111111] text-[#111111] text-xs font-sans tracking-widest uppercase transition-all"
              >
                Back to Details
              </button>
              <button
                onClick={handleNextStep}
                className="flex-1 py-3 bg-[#111111] hover:bg-[#C7A86D] text-[#F8F6F2] text-xs font-sans tracking-widest uppercase transition-all font-semibold"
              >
                Authorize Payment
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: ORDER SUCCESS */}
        {checkoutStep === "success" && (
          <div className="flex-1 flex flex-col justify-center items-center p-8 text-center bg-[#EFEAE2]/30">
            <div className="w-16 h-16 bg-[#C7A86D] text-[#F8F6F2] rounded-full flex items-center justify-center mb-6 shadow-md animate-bounce">
              <Check className="w-8 h-8 stroke-[1.5]" />
            </div>

            <h3 className="font-serif text-2xl text-[#111111] font-light mb-2 tracking-wide">
              THANK YOU, {shippingInfo.name.toUpperCase()}
            </h3>
            <p className="font-sans text-xs text-[#444444] tracking-widest uppercase text-[#C7A86D] mb-4 font-bold">
              ORDER REF: #CK-{Math.floor(Math.random() * 900000) + 100000}
            </p>

            <p className="font-sans text-xs md:text-sm text-[#444444] leading-relaxed max-w-sm mb-8 font-light">
              Your reservation has been approved in our system. A confirmation invoice has been generated and dispatched to <strong className="text-[#111111]">{shippingInfo.email}</strong>. Our Parisian packaging team is wrapping your order carefully.
            </p>

            <button
              onClick={handleOrderReset}
              className="px-8 py-3.5 bg-[#111111] hover:bg-[#C7A86D] text-xs font-sans text-[#F8F6F2] tracking-widest uppercase transition-all font-bold shadow-lg"
            >
              Discover More Collections
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// Inline fallback icon for local file cleanliness
function ShoppingBagIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.25}
      stroke="currentColor"
      className={className}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
      />
    </svg>
  );
}
