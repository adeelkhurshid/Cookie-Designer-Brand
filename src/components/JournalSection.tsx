import { useState } from "react";
import { JOURNAL_POSTS } from "../data";
import { ArrowUpRight, X, Clock, Calendar, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { JournalPost } from "../types";

export default function JournalSection() {
  const [selectedPost, setSelectedPost] = useState<JournalPost | null>(null);

  return (
    <section className="bg-[#F8F6F2] py-24 border-t border-[#E8E2DA]" id="journal-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="font-sans text-[10px] tracking-[0.3em] text-[#C7A86D] uppercase mb-3 font-semibold">
            THE MAISON MAGAZINE
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-[#111111] tracking-wide mb-4">
            THE COOKIE JOURNAL
          </h2>
          <p className="font-sans text-xs md:text-sm text-[#444444] font-light leading-relaxed tracking-wide">
            Explore our deep creative processes, sustainable raw-sourcing odysseys, and modern visual campaign collaborations.
          </p>
        </div>

        {/* Journal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {JOURNAL_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/11] bg-[#EFEAE2] overflow-hidden rounded-sm border border-[#E8E2DA] shadow-sm mb-5">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#111111]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="flex items-center gap-4 text-[10px] tracking-widest text-[#C7A86D] uppercase font-sans font-bold mb-3">
                  <span>{post.category}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8E2DA]" />
                  <span className="text-[#444444] font-light font-sans">{post.readTime}</span>
                </div>

                <h3 className="font-serif text-lg md:text-xl text-[#111111] font-light tracking-wide mb-3 group-hover:text-[#C7A86D] transition-colors duration-300">
                  {post.title}
                </h3>

                <p className="font-sans text-xs text-[#444444] font-light leading-relaxed tracking-wide mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-sans tracking-[0.15em] text-[#111111] group-hover:text-[#C7A86D] uppercase font-semibold transition-colors duration-300">
                Read Article <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FULL READ DIALOG OVERLAY */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="absolute inset-0 bg-[#111111]/70 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-[#F8F6F2] text-[#111111] p-8 md:p-12 shadow-2xl rounded-sm border border-[#E8E2DA] max-h-[85vh] overflow-y-auto z-10"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-6 right-6 text-[#111111] hover:text-[#C7A86D] p-1"
                aria-label="Close article"
              >
                <X className="w-6 h-6 stroke-[1.25]" />
              </button>

              <div className="space-y-6">
                <div className="text-center">
                  <span className="font-sans text-[9px] tracking-widest text-[#C7A86D] uppercase block mb-1 font-semibold">
                    JOURNAL SPECIAL
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl font-light text-[#111111] tracking-wide mb-3">
                    {selectedPost.title}
                  </h3>
                  <div className="flex items-center justify-center gap-4 text-[10px] text-[#444444] font-sans">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#C7A86D]" /> {selectedPost.date}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E8E2DA]" />
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#C7A86D]" /> {selectedPost.readTime}
                    </span>
                  </div>
                </div>

                <div className="relative aspect-[16/9] bg-[#EFEAE2] rounded-sm overflow-hidden border border-[#E8E2DA]">
                  <img
                    src={selectedPost.image}
                    alt={selectedPost.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="font-sans text-xs md:text-sm text-[#444444] font-light leading-relaxed tracking-wide space-y-4 pt-4 border-t border-[#E8E2DA]/50">
                  <p className="first-letter:text-3xl first-letter:font-serif first-letter:text-[#C7A86D] first-letter:float-left first-letter:mr-2">
                    {selectedPost.excerpt}
                  </p>
                  <p>
                    Behind the aesthetic presentation of each finished garment, bag, and scent lies a rigorous protocol of raw materiality testing, prototype development, and ancestral manual iteration. We reject modern hyper-industrial, fast-paced workflows in favor of a quiet dedication to slow, deliberate execution.
                  </p>
                  <p>
                    "At COOKIE®, we operate under a single, uncomplicated rule: if a piece cannot be restored, resolved, or loved for decades, it is not worthy of being produced. The true value of quiet luxury resides in this lifetime preservation guarantee."
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E8E2DA]/50 flex items-center justify-between">
                  <span className="text-[10px] tracking-wider text-[#C7A86D] font-bold">
                    COOKIE® EDITORIAL DEPT.
                  </span>
                  <BookOpen className="w-5 h-5 text-[#C7A86D] stroke-[1.25]" />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
