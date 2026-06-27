import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

interface HeroProps {
  onDiscoverClick: () => void;
}

export default function Hero({ onDiscoverClick }: HeroProps) {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#EFEAE2] flex items-center justify-center">
      {/* Cinematic Background Image Layer with Zoom/Ken Burns effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.08, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1920"
            alt="COOKIE AW26 Campaign Lookbook"
            className="w-full h-full object-cover object-top filter contrast-[1.03] brightness-[0.88]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        {/* Subtle Luxury Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/20 via-transparent to-[#111111]/40 z-10" />
      </div>

      {/* Main Campaign Hero Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-sans text-xs md:text-sm tracking-[0.4em] text-[#F8F6F2] uppercase mb-4 font-light"
        >
          AUTUMN / WINTER 2026 CAMPAIGN
        </motion.p>

        <h1 className="overflow-hidden mb-6">
          <motion.span
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="block font-serif text-5xl md:text-8xl text-[#F8F6F2] font-light tracking-wide leading-tight"
          >
            THE ART OF
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="block font-serif text-5xl md:text-8xl text-[#F8F6F2] font-light tracking-wide mt-2"
          >
            MODERN LUXURY
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="font-sans text-sm md:text-lg text-[#F8F6F2]/90 max-w-lg mx-auto mb-10 font-light tracking-wide leading-relaxed"
        >
          Designed for those who appreciate impeccable tailoring, exquisite leather craft, and uncompromising details.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onDiscoverClick}
            className="w-full sm:w-auto px-8 py-4 bg-[#F8F6F2] text-[#111111] hover:bg-[#C7A86D] hover:text-[#F8F6F2] text-xs font-sans tracking-[0.25em] uppercase transition-all duration-300 font-semibold shadow-md active:scale-95"
          >
            Discover Collection
          </button>
          <button
            onClick={() => {
              const signatureSection = document.getElementById("signature-section");
              if (signatureSection) signatureSection.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-[#F8F6F2] text-[#F8F6F2] hover:bg-[#F8F6F2] hover:text-[#111111] text-xs font-sans tracking-[0.25em] uppercase transition-all duration-300 active:scale-95"
          >
            Our Atelier Story
          </button>
        </motion.div>
      </div>

      {/* Down Indicator Icon */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ delay: 2, repeat: Infinity, duration: 2.5 }}
        onClick={onDiscoverClick}
        className="absolute bottom-8 z-25 cursor-pointer text-[#F8F6F2] hover:text-[#C7A86D] transition-colors p-2"
        aria-label="Scroll Down"
      >
        <ChevronDown className="w-6 h-6 stroke-[1.25]" />
      </motion.div>
    </section>
  );
}
