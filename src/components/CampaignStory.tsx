import { useState } from "react";
import { ArrowRight, X, Heart, Landmark, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CampaignStory() {
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  return (
    <section className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-[#111111] flex items-center justify-start py-20 px-6 md:px-12">
      {/* Background Visual */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920"
          alt="COOKIE Autumn Winter Campaign Scenic Architecture"
          className="w-full h-full object-cover object-center opacity-40 filter grayscale contrast-[1.1]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/40 to-transparent" />
      </div>

      {/* Narrative Typography */}
      <div className="relative z-10 max-w-xl text-left text-[#F8F6F2]">
        <span className="font-sans text-[10px] tracking-[0.3em] text-[#C7A86D] uppercase block mb-3 font-semibold">
          THE SEASONAL NARRATIVE
        </span>
        <h2 className="font-serif text-3xl md:text-5xl font-light text-[#F8F6F2] tracking-wide mb-4 leading-tight">
          NORTHERN LIGHT: AW26 Lookbook
        </h2>
        <p className="font-sans text-xs md:text-sm text-[#DDD2C5] font-light leading-relaxed tracking-wide mb-8">
          Captured on the wild cliffs of Northern Europe, the Autumn Winter 2026 campaign reflects raw landscape geometric structures, soft glacial shadows, and absolute sartorial clarity.
        </p>
        <button
          onClick={() => setIsStoryOpen(true)}
          className="inline-flex items-center gap-3 text-xs font-sans tracking-[0.2em] uppercase text-[#F8F6F2] hover:text-[#C7A86D] transition-colors border-b border-[#F8F6F2]/30 pb-1 hover:border-[#C7A86D] duration-300 font-semibold"
        >
          Read the Story <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* THE STORY DIARY DIALOG OVERLAY */}
      <AnimatePresence>
        {isStoryOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsStoryOpen(false)}
              className="absolute inset-0 bg-[#111111]/75 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-3xl bg-[#F8F6F2] text-[#111111] p-8 md:p-12 shadow-2xl rounded-sm border border-[#E8E2DA] max-h-[85vh] overflow-y-auto z-10"
            >
              <button
                onClick={() => setIsStoryOpen(false)}
                className="absolute top-6 right-6 text-[#111111] hover:text-[#C7A86D] p-1"
                aria-label="Close story"
              >
                <X className="w-6 h-6 stroke-[1.25]" />
              </button>

              <div className="space-y-8">
                <div className="text-center">
                  <span className="font-sans text-[9px] tracking-widest text-[#C7A86D] uppercase block mb-1 font-semibold">
                    EDITORIAL SPREAD
                  </span>
                  <h3 className="font-serif text-3xl text-[#111111] font-light tracking-wide uppercase">
                    NORTHERN GEOMETRIES
                  </h3>
                  <div className="w-12 h-[1px] bg-[#C7A86D] mx-auto mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-4">
                  <div className="space-y-4 text-xs md:text-sm text-[#444444] font-sans font-light leading-relaxed">
                    <p>
                      "For Autumn/Winter 226, we found inspiration in the sharp brutalist houses built on Norway's wind-swept coastlines. There is a magnificent tension between the pristine geometry of modern structures and the organic chaos of raw stones."
                    </p>
                    <p className="italic font-serif text-[#C7A86D]">
                      — Pierre Vane, Creative Director of COOKIE®
                    </p>
                    <p>
                      This tension is visible in the structured shoulder lines of our cashmere double coats and the soft, fluid, sand-washed drape of our silk halter garments. Quiet, effortless luxury exists when form serves function without noise.
                    </p>
                  </div>

                  <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#E8E2DA]">
                    <img
                      src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800"
                      alt="Scenery details"
                      className="w-full h-full object-cover filter brightness-95 contrast-[1.02]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="border-t border-[#E8E2DA] pt-8 grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-[#EFEAE2]/50 border border-[#E8E2DA] rounded-sm">
                    <Landmark className="w-5 h-5 mx-auto text-[#C7A86D] mb-2 stroke-[1.25]" />
                    <h5 className="font-sans text-[10px] tracking-widest text-[#111111] uppercase font-bold mb-1">
                      LOCATION
                    </h5>
                    <p className="font-sans text-[10px] text-[#444444] font-light">
                      Lofoten, Norway
                    </p>
                  </div>
                  <div className="p-4 bg-[#EFEAE2]/50 border border-[#E8E2DA] rounded-sm">
                    <Sparkles className="w-5 h-5 mx-auto text-[#C7A86D] mb-2 stroke-[1.25]" />
                    <h5 className="font-sans text-[10px] tracking-widest text-[#111111] uppercase font-bold mb-1">
                      MATERIALITY
                    </h5>
                    <p className="font-sans text-[10px] text-[#444444] font-light">
                      Cashmere & Silk
                    </p>
                  </div>
                  <div className="p-4 bg-[#EFEAE2]/50 border border-[#E8E2DA] rounded-sm">
                    <Heart className="w-5 h-5 mx-auto text-[#C7A86D] mb-2 stroke-[1.25]" />
                    <h5 className="font-sans text-[10px] tracking-widest text-[#111111] uppercase font-bold mb-1">
                      HERITAGE
                    </h5>
                    <p className="font-sans text-[10px] text-[#444444] font-light">
                      Italian Tailored
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
