import { motion } from "motion/react";
import { Product } from "../types";

interface SignatureCollectionProps {
  onSelectProduct: (product: Product) => void;
  signatureProducts: Product[];
}

export default function SignatureCollection({
  onSelectProduct,
  signatureProducts,
}: SignatureCollectionProps) {
  // Let's grab the signature products (Trench, Tote)
  const trench = signatureProducts.find((p) => p.id === "w1");
  const tote = signatureProducts.find((p) => p.id === "b1");

  return (
    <section className="bg-[#EFEAE2] py-24 border-t border-[#E8E2DA]" id="signature-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Intro */}
        <div className="max-w-xl mb-16 text-left">
          <p className="font-sans text-[10px] tracking-[0.3em] text-[#8A6A44] uppercase mb-3 font-semibold">
            THE ICONIC CODES
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-[#111111] tracking-wide mb-4">
            SIGNATURE EDITIONS
          </h2>
          <p className="font-sans text-xs md:text-sm text-[#444444] font-light leading-relaxed tracking-wider">
            A celebration of uncompromised materials, historical silhouettes, and slow craftsmanship. These pieces define the aesthetic lexicon of COOKIE®.
          </p>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Card 1: Large Trench Look (7 Columns) */}
          {trench && (
            <div
              className="lg:col-span-7 group cursor-pointer"
              onClick={() => onSelectProduct(trench)}
            >
              <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5] bg-[#DDD2C5] overflow-hidden rounded-sm border border-[#E8E2DA] shadow-md mb-6">
                <img
                  src={trench.images[0]}
                  alt={trench.name}
                  className="w-full h-full object-cover object-top transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
                
                {/* Visual Label overlay */}
                <div className="absolute bottom-8 left-8 text-left text-[#F8F6F2]">
                  <span className="font-sans text-[8px] tracking-[0.2em] uppercase border border-[#F8F6F2]/30 px-2 py-0.5 mb-2 inline-block">
                    MAISON ICON
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl font-light tracking-wide mb-1">
                    {trench.name}
                  </h3>
                  <p className="font-sans text-[10px] tracking-widest text-[#DDD2C5] uppercase">
                    From $3,450
                  </p>
                </div>
              </div>

              <div className="px-1 text-left">
                <p className="font-serif text-base text-[#111111] font-light mb-1.5 group-hover:text-[#C7A86D] transition-colors">
                  The Sartorial Trench Coat
                </p>
                <p className="font-sans text-xs text-[#444444] font-light leading-relaxed tracking-wide">
                  An architectural marvel crafted in Northern Italy from water-repellent luxury cotton gabardine. Features custom horn buttons, double-weave collar, and deep storm flap details.
                </p>
              </div>
            </div>
          )}

          {/* Card 2: Bag (5 Columns, Staggered slightly lower on desktop) */}
          {tote && (
            <div
              className="lg:col-span-5 group cursor-pointer lg:mt-16"
              onClick={() => onSelectProduct(tote)}
            >
              <div className="relative aspect-[3/4] bg-[#DDD2C5] overflow-hidden rounded-sm border border-[#E8E2DA] shadow-md mb-6">
                <img
                  src={tote.images[0]}
                  alt={tote.name}
                  className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700" />

                {/* Visual Label overlay */}
                <div className="absolute bottom-8 left-8 text-left text-[#F8F6F2]">
                  <span className="font-sans text-[8px] tracking-[0.2em] uppercase border border-[#F8F6F2]/30 px-2 py-0.5 mb-2 inline-block">
                    CRAFT MASTERPIECE
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl font-light tracking-wide mb-1">
                    {tote.name}
                  </h3>
                  <p className="font-sans text-[10px] tracking-widest text-[#DDD2C5] uppercase">
                    From $4,200
                  </p>
                </div>
              </div>

              <div className="px-1 text-left">
                <p className="font-serif text-base text-[#111111] font-light mb-1.5 group-hover:text-[#C7A86D] transition-colors">
                  The Cookie Signet Tote Bag
                </p>
                <p className="font-sans text-xs text-[#444444] font-light leading-relaxed tracking-wide">
                  Entirely hand-assembled in Florence by third-generation bag-makers. Features solid brass 24k plated padlock details, painted double edges, and modular internal pockets.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
