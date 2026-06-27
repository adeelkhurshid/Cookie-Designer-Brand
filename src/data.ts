import { Product, Store, JournalPost } from "./types";

export const PRODUCTS: Product[] = [
  // WOMEN'S COLLECTION
  {
    id: "w1",
    name: "Atelier Tailored Trench",
    category: "Women",
    price: 3450,
    description: "An iconic double-breasted trench coat tailored in Italy from water-repellent gabardine. Features signature hand-finished stitching, horn buttons, and a structured silhouette that embodies timeless modern elegance.",
    images: [
      "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "Made in Italy",
      "100% premium double-weave gabardine cotton",
      "Sartorial hand-finished pick-stitch details",
      "Signature horn buttons with antique gold backing",
      "Dry clean only"
    ],
    sizes: ["FR 34", "FR 36", "FR 38", "FR 40", "FR 42"],
    colors: [
      { name: "Ivory White", hex: "#F8F6F2" },
      { name: "Warm Stone", hex: "#EFEAE2" },
      { name: "Deep Black", hex: "#111111" }
    ],
    isNew: true,
    isFeatured: true,
    isSignature: true,
    rating: 4.9
  },
  {
    id: "w2",
    name: "Draped Silk Halter Dress",
    category: "Women",
    price: 1890,
    description: "Crafted from heavy sand-washed silk, this fluid gown drape cascades elegantly down the back. Designed with a clean halter neck and asymmetrical hemline for a striking minimalist evening silhouette.",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "100% mulberry heavy sand-washed silk",
      "Seamless hidden side closure",
      "Floor-length with elegant fluid back drape",
      "Delicate hand-rolled hems",
      "Dry clean recommended"
    ],
    sizes: ["FR 34", "FR 36", "FR 38", "FR 40"],
    colors: [
      { name: "Antique Gold", hex: "#C7A86D" },
      { name: "Deep Black", hex: "#111111" }
    ],
    isNew: true,
    rating: 4.8
  },
  {
    id: "w3",
    name: "Sartorial Wool Double Blazer",
    category: "Women",
    price: 2200,
    description: "A meticulously tailored double-breasted blazer featuring sharp peak lapels and padded structured shoulders. Made from ultra-fine virgin wool with a full silk-blend lining.",
    images: [
      "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "100% extra-fine virgin wool",
      "Full monogram silk-blend lining",
      "Structured padded shoulders and peak lapels",
      "Dual vent back",
      "Tailored fit"
    ],
    sizes: ["FR 36", "FR 38", "FR 40", "FR 42"],
    colors: [
      { name: "Charcoal", hex: "#444444" },
      { name: "Deep Black", hex: "#111111" }
    ],
    rating: 4.7
  },
  // MEN'S COLLECTION
  {
    id: "m1",
    name: "Classic Cashmere Overcoat",
    category: "Men",
    price: 3800,
    description: "A timeless, straight-cut overcoat hand-stitched from ultra-luxurious double-faced Mongolian cashmere. Features structured shoulders, notch lapels, and hidden placket for a pristine, minimalist finish.",
    images: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "100% pure Mongolian double-faced cashmere",
      "Entirely hand-stitched seams (takes 18 artisan hours)",
      "Unlined body for soft, fluid drape; silk-lined sleeves",
      "Three-button closure with genuine horn buttons",
      "Bespoke internal pockets"
    ],
    sizes: ["IT 46", "IT 48", "IT 50", "IT 52", "IT 54"],
    colors: [
      { name: "Deep Black", hex: "#111111" },
      { name: "Warm Stone", hex: "#EFEAE2" }
    ],
    isFeatured: true,
    isSignature: true,
    rating: 5.0
  },
  {
    id: "m2",
    name: "Deconstructed Linen Tailored Jacket",
    category: "Men",
    price: 1950,
    description: "An effortless casual-tailoring option in structured heavy-weight French flax linen. Unstructured shoulders and an unlined interior create a beautiful, relaxed holiday drape.",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1555069519-03000b2f588d?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "100% natural French flax linen",
      "Unstructured, soft-shoulder tailoring",
      "Mother of pearl buttons",
      "Double back vents",
      "Made in France"
    ],
    sizes: ["IT 48", "IT 50", "IT 52", "IT 54"],
    colors: [
      { name: "Warm Stone", hex: "#EFEAE2" },
      { name: "Soft Beige", hex: "#DDD2C5" }
    ],
    isNew: true,
    rating: 4.6
  },
  // LEATHER GOODS (BAGS)
  {
    id: "b1",
    name: "The Cookie Signet Tote",
    category: "Bags",
    price: 4200,
    description: "Our signature tote, masterfully handcrafted from thick-grain calfskin leather with hand-painted raw edges. The spacious suede-lined interior features modular pockets, while the exterior is adorned with a custom brass padlock.",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "100% full-grain Italian calfskin leather",
      "Plush velvet-suede lining in Antique Gold",
      "Hand-applied triple edge-painting",
      "Heavy-weight solid brass hardware with 24k gold plating",
      "Includes protective linen dust bag"
    ],
    sizes: ["Medium", "Large"],
    colors: [
      { name: "Warm Stone", hex: "#EFEAE2" },
      { name: "Deep Black", hex: "#111111" },
      { name: "Luxury Bronze", hex: "#8A6A44" }
    ],
    isFeatured: true,
    isSignature: true,
    isNew: true,
    rating: 5.0
  },
  {
    id: "b2",
    name: "Atelier Crossbody Pochette",
    category: "Bags",
    price: 2850,
    description: "A architectural evening crossbody clutch with clean geometric contours. Designed with a custom antique gold clasp inspired by traditional modern sculpture, with an adjustable, convertible strap.",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc15a490?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "Polished smooth box-calf leather",
      "Magnetic gold structural sculptural clasp",
      "Three accordion compartments inside",
      "Detachable slide-on gold chain strap",
      "Made in Florence, Italy"
    ],
    sizes: ["One Size"],
    colors: [
      { name: "Deep Black", hex: "#111111" },
      { name: "Antique Gold", hex: "#C7A86D" },
      { name: "Ivory White", hex: "#F8F6F2" }
    ],
    rating: 4.9
  },
  // SHOES
  {
    id: "s1",
    name: "Signature Hand-Welted Loafer",
    category: "Shoes",
    price: 1100,
    description: "Classic penny loafers constructed with the finest hand-welted Goodyear stitch. Featuring bespoke box calf leather that patinas beautifully over time, complete with solid stacked leather heels.",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "Goodyear hand-welted construction",
      "Full-grain box calf leather upper",
      "Hand-polished edge stains",
      "Channelled sole stitching with brass brass pegs",
      "Made in Northampton, UK"
    ],
    sizes: ["EU 40", "EU 41", "EU 42", "EU 43", "EU 44"],
    colors: [
      { name: "Deep Black", hex: "#111111" },
      { name: "Luxury Bronze", hex: "#8A6A44" }
    ],
    isFeatured: true,
    rating: 4.8
  },
  {
    id: "s2",
    name: "Atelier Calfskin Court Sneaker",
    category: "Shoes",
    price: 850,
    description: "An absolute study in minimalist footwear. Featuring zero external branding, the Court sneaker is crafted from glove-grade calfskin and fully lined in breathable natural shear-smooth leather.",
    images: [
      "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "Handcrafted in Civitanova, Italy",
      "Supple full-grain calfskin leather",
      "Reinforced natural Margom rubber cup sole",
      "Waxed premium flat-knit cotton laces",
      "Anatomically contoured padded insole"
    ],
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"],
    colors: [
      { name: "Ivory White", hex: "#F8F6F2" },
      { name: "Deep Black", hex: "#111111" }
    ],
    isNew: true,
    rating: 4.9
  },
  // ACCESSORIES
  {
    id: "a1",
    name: "Monolith Gold-Trim Chronograph",
    category: "Accessories",
    price: 5200,
    description: "An exquisite watch combining industrial brutalist lines with luxurious refinements. Fitted with a bespoke hand-stitched alligator strap, high-frequency mechanical movement, and an 18k brushed gold frame.",
    images: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "18k solid gold brushed bezel and crown",
      "Premium automatic Swiss-made caliber with 48h reserve",
      "Anti-reflective sapphire crystal glass",
      "Bespoke matte-finish genuine alligator strap",
      "Water resistant to 50 meters"
    ],
    sizes: ["38mm", "41mm"],
    colors: [
      { name: "Antique Gold", hex: "#C7A86D" },
      { name: "Deep Black", hex: "#111111" }
    ],
    isFeatured: true,
    rating: 5.0
  },
  {
    id: "a2",
    name: "Atelier Sculptural Acetate Sunglasses",
    category: "Accessories",
    price: 4900,
    description: "Thick bevelled sunglasses handcrafted in Japan from custom cured cellulose acetate. Featuring gold metal core-wires with precise laser engravings and 100% UV protection mineral lenses.",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "Premium cured cellulose acetate frame",
      "Durable 7-barrel gold-plated hinge design",
      "Japanese mineral glass lenses with anti-fog coat",
      "100% UVA/UVB shield",
      "Includes leather case and cleaning cloth"
    ],
    sizes: ["One Size"],
    colors: [
      { name: "Deep Black", hex: "#111111" },
      { name: "Soft Beige", hex: "#DDD2C5" }
    ],
    rating: 4.7
  },
  // FRAGRANCES
  {
    id: "f1",
    name: "Atelier No. 1 Eau de Parfum",
    category: "Fragrances",
    price: 280,
    description: "An olfactory masterpiece evoking natural warmth and structured architectural space. Featuring notes of dry Mysore sandalwood, top-notes of fresh Calabrian bergamot, balanced on deep fossil amber.",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800"
    ],
    details: [
      "Hand-poured in Grasse, France",
      "Primary Notes: Sandalwood, Cardamom, Papyrus, Cedar wood",
      "Secondary Notes: Amber, Bergamot, Soft Leather",
      "Heavy weighted glass flacon with solid magnetic cap",
      "Gender-neutral signature scent"
    ],
    sizes: ["50ml", "100ml"],
    colors: [
      { name: "Soft Amber", hex: "#C7A86D" }
    ],
    isFeatured: true,
    isNew: true,
    rating: 4.9
  }
];

export const BOUTIQUES: Store[] = [
  {
    id: "st1",
    name: "COOKIE Paris Flagship",
    address: "24 Rue du Faubourg Saint-Honoré",
    city: "Paris, France",
    phone: "+33 1 42 68 53 00",
    hours: [
      "Mon - Sat: 10:00 AM - 7:00 PM",
      "Sunday: Closed"
    ],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "st2",
    name: "COOKIE Milan Atelier",
    address: "Via Monte Napoleone, 8",
    city: "Milan, Italy",
    phone: "+39 02 7600 1234",
    hours: [
      "Mon - Sat: 10:30 AM - 7:30 PM",
      "Sunday: 11:00 AM - 6:00 PM"
    ],
    image: "https://images.unsplash.com/photo-1582037928867-67709cf77673?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "st3",
    name: "COOKIE New York Mansion",
    address: "743 Madison Avenue",
    city: "New York, NY",
    phone: "+1 (212) 555-0198",
    hours: [
      "Mon - Sat: 10:00 AM - 6:00 PM",
      "Sunday: 12:00 PM - 5:00 PM"
    ],
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800"
  }
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: "j1",
    title: "Atelier Autumn/Winter 2026",
    category: "Collection",
    date: "June 2026",
    readTime: "5 min read",
    excerpt: "Exploring architectural restraint and structured double-faced tailoring in natural raw landscapes. Shot in Northern Norway's remote geometric cabins.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "j2",
    title: "The Art of Hand-Welted Footwear",
    category: "Craftsmanship",
    date: "May 2026",
    readTime: "8 min read",
    excerpt: "Behind the doors of our Northamptonshire workshops, where third-generation shoemakers execute the iconic 214-step Goodyear Welted process.",
    image: "https://images.unsplash.com/photo-1513829096999-4978602294fa?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "j3",
    title: "Quiet Luxury: Odysseys of Pure Sandalwood",
    category: "Olfactory",
    date: "April 2026",
    readTime: "4 min read",
    excerpt: "Journeying to Karnataka's sustainable reserves to source the precious core-wood that fuels the deep warm heart of COOKIE Atelier No.1.",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800"
  }
];
