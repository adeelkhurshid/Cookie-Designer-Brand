import React, { useState } from "react";
import { BOUTIQUES } from "../data";
import { Calendar, Clock, MapPin, Phone, Sparkles, Check, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Store } from "../types";

export default function BoutiqueLocator() {
  const [selectedBoutique, setSelectedBoutique] = useState<Store>(BOUTIQUES[0]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    service: "Personal Styling Consult",
  });
  const [isBooked, setIsBooked] = useState(false);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.email || !bookingForm.date || !bookingForm.time) {
      alert("Please complete all requested scheduler details.");
      return;
    }
    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
      setIsBookingOpen(false);
      setBookingForm({ name: "", email: "", date: "", time: "", service: "Personal Styling Consult" });
    }, 3000);
  };

  return (
    <section className="bg-[#F8F6F2] py-24 border-t border-[#E8E2DA]" id="boutique-locator">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="font-sans text-[10px] tracking-[0.3em] text-[#C7A86D] uppercase mb-3 font-semibold">
            MAISON DESTINATIONS
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-[#111111] tracking-wide mb-4">
            OUR BOUTIQUE PLACES
          </h2>
          <p className="font-sans text-xs md:text-sm text-[#444444] font-light leading-relaxed tracking-wide">
            Immerse yourself in the tailored architecture of COOKIE®. Receive physical artisan touchpoints, private preview viewings, and customized styling consults.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT: Boutique selectors list (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {BOUTIQUES.map((store) => {
              const isSelected = selectedBoutique.id === store.id;
              return (
                <button
                  key={store.id}
                  onClick={() => setSelectedBoutique(store)}
                  className={`w-full text-left p-6 border transition-all duration-500 rounded-sm flex justify-between items-center ${
                    isSelected
                      ? "border-[#111111] bg-[#EFEAE2]"
                      : "border-[#E8E2DA] bg-transparent hover:border-[#111111]/60"
                  }`}
                >
                  <div>
                    <h3 className="font-serif text-lg text-[#111111] font-light tracking-wide mb-1">
                      {store.name}
                    </h3>
                    <p className="font-sans text-xs text-[#444444] mb-3 font-light">
                      {store.city}
                    </p>
                    <div className="flex items-center gap-2 text-[11px] text-[#444444] font-sans mb-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C7A86D]" />
                      <span>{store.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[#444444] font-sans">
                      <Phone className="w-3.5 h-3.5 text-[#C7A86D]" />
                      <span>{store.phone}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-[#C7A86D] transition-transform duration-300 ${isSelected ? "translate-x-1" : ""}`} />
                </button>
              );
            })}
          </div>

          {/* RIGHT: Featured Boutique visual and CTA (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] bg-[#EFEAE2] rounded-sm overflow-hidden shadow-lg mb-6 border border-[#E8E2DA]">
              <img
                src={selectedBoutique.image}
                alt={selectedBoutique.name}
                className="w-full h-full object-cover transition-all duration-[2000ms] ease-out scale-100"
                referrerPolicy="no-referrer"
              />
              {/* Overlay with subtle shadow */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/30 to-transparent" />
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#EFEAE2] p-6 border border-[#E8E2DA] rounded-sm">
              <div>
                <h4 className="font-serif text-sm font-semibold tracking-wide text-[#111111] mb-1">
                  Atelier Hours
                </h4>
                <div className="space-y-1">
                  {selectedBoutique.hours.map((line, idx) => (
                    <p key={idx} className="font-sans text-xs text-[#444444] font-light">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#111111] hover:bg-[#C7A86D] text-[#F8F6F2] font-sans text-xs tracking-widest uppercase transition-colors font-bold shadow-md active:scale-95 duration-300"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BOOKING ATELIER DRAWER OVERLAY */}
      <AnimatePresence>
        {isBookingOpen && (
          <div className="fixed inset-0 z-[120] flex justify-center items-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookingOpen(false)}
              className="absolute inset-0 bg-[#111111]/50 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-[#F8F6F2] text-[#111111] p-8 shadow-2xl rounded-sm border border-[#E8E2DA] z-10"
            >
              <button
                onClick={() => setIsBookingOpen(false)}
                className="absolute top-4 right-4 text-[#111111] hover:text-[#C7A86D] p-1"
                aria-label="Close scheduling"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>

              {isBooked ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 bg-[#C7A86D] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-light text-[#111111] mb-2 uppercase">
                    Slot Reserved
                  </h3>
                  <p className="font-sans text-xs text-[#444444] leading-relaxed mb-1.5">
                    We have successfully registered your styling appointment at:
                  </p>
                  <strong className="font-serif text-[#111111] block mb-4">{selectedBoutique.name}</strong>
                  <p className="font-sans text-[11px] text-[#C7A86D] tracking-wider uppercase">
                    CONFIRMATION TRANSMITTED VIA EMAIL
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="text-center mb-6">
                    <span className="font-sans text-[9px] tracking-widest text-[#C7A86D] uppercase block mb-1 font-semibold">
                      PRIVATE ATELIER SCHEDULING
                    </span>
                    <h3 className="font-serif text-xl text-[#111111] font-light">
                      BOOK A BOUTIQUE VISIT
                    </h3>
                    <p className="font-sans text-[11px] text-[#444444] font-light mt-1">
                      {selectedBoutique.name}
                    </p>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                      placeholder="Diana Prince"
                      className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                      Email Coordinates *
                    </label>
                    <input
                      type="email"
                      required
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                      placeholder="diana@atlantis.com"
                      className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                      Service Type *
                    </label>
                    <select
                      value={bookingForm.service}
                      onChange={(e) => setBookingForm({ ...bookingForm, service: e.target.value })}
                      className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-all"
                    >
                      <option value="Personal Styling Consult">Personal Styling Consultation</option>
                      <option value="Tailoring & Bespoke Fitting">Tailoring & Bespoke Fitting</option>
                      <option value="Private Trunk View">Private Trunk Collection View</option>
                      <option value="Leather Goods Engraving">Leather Monogramming fitting</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                        className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-wider text-[#444444] uppercase font-sans font-semibold mb-1">
                        Preferred Time *
                      </label>
                      <input
                        type="time"
                        required
                        value={bookingForm.time}
                        onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                        className="w-full bg-white border border-[#E8E2DA] focus:border-[#C7A86D] focus:outline-none p-3 text-xs font-sans transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 bg-[#111111] hover:bg-[#C7A86D] text-[#F8F6F2] font-sans text-xs tracking-widest uppercase transition-all font-bold flex items-center justify-center gap-2 pt-1"
                  >
                    Confirm Atelier Booking <Sparkles className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
