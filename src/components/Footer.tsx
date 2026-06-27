import React, { useState } from "react";
import { ArrowRight, Globe, ShieldCheck, Mail, Check } from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("EN");
  const [selectedCountry, setSelectedCountry] = useState("United States");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail("");
      setSubscribed(false);
    }, 4000);
  };

  const countries = ["United States", "France", "Italy", "United Kingdom", "Japan", "United Arab Emirates"];
  const languages = [
    { code: "EN", label: "English" },
    { code: "FR", label: "Français" },
    { code: "IT", label: "Italiano" },
    { code: "JA", label: "日本語" },
  ];

  return (
    <footer className="bg-[#111111] text-[#F8F6F2] pt-24 pb-12 border-t border-[#8A6A44]/20 font-sans" id="cookie-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* UPPER ROW: NEWSLETTER INPUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#F8F6F2]/10">
          <div className="lg:col-span-5">
            <h3 className="font-serif text-2xl md:text-3xl font-light text-[#F8F6F2] tracking-wide mb-3">
              ENTER THE WORLD OF COOKIE
            </h3>
            <p className="text-xs text-[#DDD2C5]/80 font-light leading-relaxed tracking-wide">
              Subscribe to receive customized invitations to private boutique collection showings, seasonal campaigns, and tailored digital communications.
            </p>
          </div>

          <div className="lg:col-span-7 flex items-center justify-start lg:justify-end">
            {subscribed ? (
              <div className="flex items-center gap-3 text-[#C7A86D] text-sm tracking-wider font-semibold animate-pulse">
                <Check className="w-5 h-5 text-[#C7A86D]" />
                <span>WELCOME TO THE MAISON FAMILY</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative w-full max-w-md">
                <input
                  type="email"
                  required
                  placeholder="Your Email Coordinates"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-[#F8F6F2]/20 focus:border-[#C7A86D] py-3.5 text-sm focus:outline-none pr-10 placeholder-[#DDD2C5]/50 tracking-wider transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-[#F8F6F2] hover:text-[#C7A86D] transition-colors"
                  aria-label="Subscribe email"
                >
                  <ArrowRight className="w-5 h-5 stroke-[1.5]" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* MIDDLE ROW: COLUMNS */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-16 text-xs text-[#DDD2C5]/70 font-light tracking-wide">
          {/* Col 1 */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#F8F6F2] font-semibold">
              CUSTOMER SERVICES
            </h4>
            <div className="flex flex-col gap-2.5">
              <a href="#services" className="hover:text-[#C7A86D] transition-colors">Book a Personal Fitting</a>
              <a href="#services" className="hover:text-[#C7A86D] transition-colors">Complimentary Shipping & Returns</a>
              <a href="#services" className="hover:text-[#C7A86D] transition-colors">Artisan Care & Alterations</a>
              <a href="#services" className="hover:text-[#C7A86D] transition-colors">Digital Gift Certificates</a>
              <a href="#services" className="hover:text-[#C7A86D] transition-colors">FAQ & Contact Us</a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#F8F6F2] font-semibold">
              THE BOUTIQUES
            </h4>
            <div className="flex flex-col gap-2.5">
              <a href="#boutique-locator" className="hover:text-[#C7A86D] transition-colors">COOKIE Paris Flagship</a>
              <a href="#boutique-locator" className="hover:text-[#C7A86D] transition-colors">COOKIE Milan Atelier</a>
              <a href="#boutique-locator" className="hover:text-[#C7A86D] transition-colors">COOKIE Madison Ave NYC</a>
              <a href="#boutique-locator" className="hover:text-[#C7A86D] transition-colors">All Global Locations</a>
            </div>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#F8F6F2] font-semibold">
              THE HOUSE
            </h4>
            <div className="flex flex-col gap-2.5">
              <a href="#craftsmanship-section" className="hover:text-[#C7A86D] transition-colors">Philosophy & Heritage</a>
              <a href="#craftsmanship-section" className="hover:text-[#C7A86D] transition-colors">Artisan Sourcing</a>
              <a href="#journal-section" className="hover:text-[#C7A86D] transition-colors">Seasonal Journal</a>
              <a href="#careers" className="hover:text-[#C7A86D] transition-colors">Creative Careers</a>
              <a href="#press" className="hover:text-[#C7A86D] transition-colors">Press Office</a>
            </div>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col gap-4">
            <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#F8F6F2] font-semibold">
              MAISON SOCIALS
            </h4>
            <div className="flex flex-col gap-2.5">
              <a href="#social" className="hover:text-[#C7A86D] transition-colors">Instagram</a>
              <a href="#social" className="hover:text-[#C7A86D] transition-colors">Pinterest</a>
              <a href="#social" className="hover:text-[#C7A86D] transition-colors">YouTube</a>
              <a href="#social" className="hover:text-[#C7A86D] transition-colors">WeChat Atelier</a>
            </div>
          </div>

          {/* Col 5: Selectors desktop only */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 flex flex-col gap-6 justify-start">
            <div>
              <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#F8F6F2] font-semibold mb-3">
                LOCATION & REGION
              </h4>
              <div className="relative">
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full bg-transparent border border-[#F8F6F2]/10 hover:border-[#C7A86D] p-2.5 text-xs focus:outline-none text-[#DDD2C5] rounded-sm transition-colors"
                >
                  {countries.map((c) => (
                    <option key={c} value={c} className="bg-[#111111] text-[#F8F6F2]">
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <h4 className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#F8F6F2] font-semibold mb-3">
                LANGUAGE
              </h4>
              <div className="flex gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setSelectedLanguage(lang.code)}
                    className={`px-2.5 py-1.5 border text-[10px] rounded-sm font-semibold transition-all ${
                      selectedLanguage === lang.code
                        ? "border-[#C7A86D] bg-[#C7A86D] text-[#111111]"
                        : "border-[#F8F6F2]/10 hover:border-[#C7A86D] text-[#DDD2C5]"
                    }`}
                  >
                    {lang.code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW: COPYRIGHT & CREDITS */}
        <div className="border-t border-[#F8F6F2]/10 pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] text-[#DDD2C5]/50 tracking-wider">
          <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start mb-4 md:mb-0">
            <span>© {new Date().getFullYear()} COOKIE® LUXURY FASHION HOUSE. ALL RIGHTS RESERVED.</span>
            <span className="hidden md:inline text-[#F8F6F2]/20">|</span>
            <a href="#privacy" className="hover:text-[#F8F6F2] transition-colors">Privacy Policy</a>
            <span className="hidden md:inline text-[#F8F6F2]/20">|</span>
            <a href="#terms" className="hover:text-[#F8F6F2] transition-colors">Terms of Use</a>
            <span className="hidden md:inline text-[#F8F6F2]/20">|</span>
            <a href="#accessibility" className="hover:text-[#F8F6F2] transition-colors">Accessibility Statement</a>
          </div>

          <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.25em] text-[#C7A86D]">
            <Globe className="w-3.5 h-3.5" />
            <span>SECURE MAISON CERTIFIED</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
