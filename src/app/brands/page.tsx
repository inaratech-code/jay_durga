"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const allBrands = [
  { id: "loreal", name: "L'Oréal Paris", desc: "Premium skincare and makeup." },
  { id: "maybelline", name: "Maybelline", desc: "Trend-setting cosmetics." },
  { id: "lakme", name: "Lakmé", desc: "Classic beauty essentials." },
  { id: "garnier", name: "Garnier", desc: "Natural haircare and skincare." },
  { id: "nivea", name: "Nivea", desc: "Deep moisturizing body care." },
  { id: "lotus", name: "Lotus Herbals", desc: "Ayurvedic inspired beauty." },
  { id: "plum", name: "Plum", desc: "100% Vegan & cruelty-free." },
  { id: "minimalist", name: "Minimalist", desc: "Transparent active skincare." },
];

export default function BrandsPage() {
  return (
    <div className="pt-24 pb-20 md:pt-32 min-h-screen bg-[#faf8f7]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 md:mb-24">
           <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase block mb-3">Portfolio</span>
           <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-brand-dark mb-6">Our <span className="font-semibold italic font-serif">Brand Partners</span></h1>
           <p className="text-brand-muted max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed">
             We officially distribute a curated selection of the world's leading cosmetic and personal care brands to high-end retailers and salons across Nepal.
           </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {allBrands.map((brand, i) => (
            <Link key={brand.id} href={`/brands/${brand.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group h-[200px] md:h-[240px] bg-white rounded-[2rem] border border-brand-pink/40 flex flex-col items-center justify-center p-6 text-center shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_10px_40px_rgba(212,175,55,0.08)] hover:border-brand-gold/30 transition-all duration-500 cursor-pointer relative overflow-hidden"
              >
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-nude/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                 <h2 className="text-2xl md:text-3xl font-light text-brand-dark group-hover:text-brand-gold transition-colors duration-300 relative z-10">{brand.name}</h2>
                 <p className="text-xs text-brand-muted mt-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 relative z-10 hidden md:block">
                    {brand.desc}
                 </p>
                 
                 <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 text-brand-gold">
                    <ArrowRight size={18} />
                 </div>
              </motion.div>
            </Link>
          ))}
        </div>
        
        <div className="mt-20 text-center bg-white p-8 rounded-3xl border border-brand-pink/50">
            <h3 className="text-xl font-medium text-brand-dark mb-2">Looking to stock these brands?</h3>
            <p className="text-sm text-brand-muted mb-6">Contact our B2B team for an official price sheet and minimum order quantities.</p>
            <a 
                href="https://wa.me/9779800000000?text=I'd%20like%20to%20request%20the%20brand%20catalog%20and%20pricing." 
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-brand-dark text-white hover:bg-brand-gold transition-colors text-sm font-semibold rounded-full"
            >
                Request B2B Catalog
            </a>
        </div>
      </div>
    </div>
  );
}
