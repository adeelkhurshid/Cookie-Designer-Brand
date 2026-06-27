import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface ArtisanTab {
  id: string;
  title: string;
  subtitle: string;
  narrative: string;
  details: string[];
  image: string;
}

const TABS: ArtisanTab[] = [
  {
    id: "leather",
    title: "SARTORIAL LEATHER SELECTION",
    subtitle: "Florence, Italy",
    narrative: "Each hide used in COOKIE® leather goods undergoes a meticulous hand-inspection process. Only the top 2% of premium full-grain calfskins are curated. Our edge-painting is applied in triple layers by hand, creating unmatched structural resilience and a soft, supple hand-feel that patinas gracefully over a lifetime.",
    details: [
      "100% trace-monitored Italian tanneries",
      "Triple-layered organic vegetable dye solutions",
      "Signature solid-brass metalwork fittings plated in 24k gold",
      "Slow leather tempering preserving natural surface structures"
    ],
    image: "https://images.unsplash.com/photo-1513829096999-4978602294fa?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "tailoring",
    title: "THE ART OF SLOW TAILORING",
    subtitle: "Paris, France",
    narrative: "Our classic coats, trench lines, and double-breasted blazers are constructed with full floating canvas interiors. Hand-basted shoulders, hand-welted pocket borders, and delicate silk linings are configured to custom contours, offering an incredibly natural drape, soft shoulder flexibility, and structural permanence.",
    details: [
      "Floating hair-canvas chest support panels",
      "Sartorial hand-picked pick-stitch trims",
      "Premium Mongolian cashmere and French flax linen fibers",
      "Over 18 hours of dedicated master tailoring per jacket"
    ],
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "fragrances",
    title: "OLFACTORY SCIENCE & LAB",
    subtitle: "Grasse, France",
    narrative: "COOKIE® fragrances are designed in collaboration with master noses in Grasse. We utilize sustainably harvested extra-fine sandalwood core wood, hand-squeezed Calabrian bergamot rinds, and fossilized amber resins. Aged in French oak barrels to concentrate, resulting in deep sillage and exceptional longevity.",
    details: [
      "Sustainably harvested raw botanical oils",
      "4-month slow barrel-aging concentrate period",
      "Bespoke solid magnetic glass bottles with heavy-metal caps",
      "Gender-neutral, layerable compound blends"
    ],
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Craftsmanship() {
  const [activeTab, setActiveTab] = useState<string>("leather");

  const currentData = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <section className="bg-[#EFEAE2] py-24 border-t border-[#E8E2DA]" id="craftsmanship-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16 border-b border-[#E8E2DA] pb-8">
          <div>
            <span className="font-sans text-[10px] tracking-[0.3em] text-[#8A6A44] uppercase block mb-3 font-semibold">
              MAISON CRAFTSMANSHIP
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-[#111111] tracking-wide">
              TIMELESS CRAFT. MODERN LUXURY.
            </h2>
          </div>
          {/* Tabs Navigation */}
          <div className="flex flex-wrap gap-2 lg:gap-4 mt-4 lg:mt-0">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs font-sans tracking-[0.2em] uppercase transition-all duration-300 rounded-sm ${
                  activeTab === tab.id
                    ? "bg-[#111111] text-[#F8F6F2] font-semibold"
                    : "bg-transparent text-[#444444] hover:text-[#111111] hover:bg-[#DDD2C5]/30"
                }`}
              >
                {tab.id.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Content Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            {/* LEFT: Text storytelling */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <span className="font-sans text-[10px] tracking-[0.25em] text-[#C7A86D] uppercase block mb-2 font-bold">
                {currentData.subtitle}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-light text-[#111111] tracking-wide mb-6 leading-tight">
                {currentData.title}
              </h3>
              <p className="font-sans text-xs md:text-sm text-[#444444] font-light leading-relaxed tracking-wide mb-8">
                {currentData.narrative}
              </p>

              {/* Highlights Bullet List */}
              <div className="space-y-4">
                <h4 className="font-sans text-[10px] tracking-[0.2em] text-[#111111] uppercase font-bold">
                  SARTORIAL PROTOCOLS
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentData.details.map((detail, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-[#F8F6F2]/60 border border-[#E8E2DA] rounded-sm text-xs font-sans font-light text-[#444444] flex items-start gap-3"
                    >
                      <span className="text-[#C7A86D] text-xs font-semibold">•</span>
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Visual Canvas */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-[#DDD2C5] rounded-sm overflow-hidden shadow-lg border border-[#E8E2DA]">
                {/* Visual Image */}
                <img
                  src={
                    currentData.id === "leather"
                      ? "https://images.unsplash.com/photo-1513829096999-4978602294fa?auto=format&fit=crop&q=80&w=1000"
                      : currentData.id === "tailoring"
                      ? "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000"
                      : "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=1000"
                  }
                  alt={currentData.title}
                  className="w-full h-full object-cover filter contrast-[1.02]"
                  referrerPolicy="no-referrer"
                />
                {/* Staggered visual accent detail card */}
                <div className="absolute bottom-6 left-6 bg-[#F8F6F2] p-4 shadow-xl max-w-xs border border-[#E8E2DA] hidden sm:block">
                  <span className="font-mono text-[9px] text-[#C7A86D] uppercase block mb-1">
                    [ ATELIER AUTHENTIC ]
                  </span>
                  <p className="font-serif text-xs text-[#111111] italic leading-relaxed">
                    "Every micro stitch represents our heritage, carefully executed by master hands."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
