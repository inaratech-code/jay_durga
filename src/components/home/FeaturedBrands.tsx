"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const brands = [
  "L'Oréal Paris",
  "Maybelline",
  "Lakmé",
  "Garnier",
  "Nivea",
  "Lotus Herbals",
  "Plum",
  "Minimalist"
];

export default function FeaturedBrands() {
  return (
    <section className="py-12 border-y border-brand-pink/50 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center justify-center gap-6">
        <div className="w-full flex justify-between items-center mb-2">
            <p className="text-xs md:text-sm tracking-widest text-brand-muted uppercase font-medium">Distributing World Class Brands</p>
            <Link href="/brands" className="hidden md:flex items-center gap-1 text-sm font-semibold text-brand-dark hover:text-brand-gold transition-colors">
               View All Brands <ArrowRight size={14} />
            </Link>
        </div>
        
        <div className="relative w-full flex overflow-hidden mask-edges">
          {/* Marquee Animation */}
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 25, ease: "linear", repeat: Infinity }}
            className="flex items-center whitespace-nowrap min-w-[200%]"
          >
            {[...brands, ...brands].map((brand, i) => (
              <div 
                key={i} 
                className="w-[180px] md:w-[220px] flex-shrink-0 flex items-center justify-center text-xl md:text-2xl font-light text-brand-dark/30 hover:text-brand-gold transition-colors cursor-default select-none"
              >
                {brand}
              </div>
            ))}
          </motion.div>
        </div>
        
        <Link href="/brands" className="md:hidden flex items-center gap-1 text-xs font-semibold text-brand-dark hover:text-brand-gold transition-colors mt-4 bg-brand-light px-4 py-2 rounded-full border border-brand-pink">
           View All Brands <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
