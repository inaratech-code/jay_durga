"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MessageCircle, Star } from "lucide-react";
import Image from "next/image";

const products = [
  { id: 1, name: "Hyaluronic Acid Glow Serum", brand: "L'Oréal Paris", category: "Serum", image: "/images/serum.png", tags: ["High Demand"] },
  { id: 2, name: "Fit Me Matte Foundation", brand: "Maybelline", category: "Makeup", image: "/images/makeup.png", tags: ["Available in Bulk", "Imported Stock"] },
  { id: 3, name: "Vitamin C Brightening Wash", brand: "Garnier", category: "Cleanser", image: "/images/skincare.png", tags: ["Available in Bulk"] },
  { id: 4, name: "Lumi Cream Moisturizer", brand: "Lakmé", category: "Moisturizer", image: "/images/hero.png", tags: ["Imported Stock"] },
];

export default function TrendingProducts() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-light text-brand-dark mb-4">Trending <span className="font-semibold italic font-serif text-brand-gold">Portfolio</span></h2>
          <p className="text-brand-muted max-w-xl mx-auto text-sm md:text-base">A snapshot of the authentic international products currently in distribution.</p>
        </div>

        {/* 2-Column on Mobile, 4-Column on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative flex flex-col"
            >
              <div className="relative aspect-[3/4] mb-3 bg-brand-light overflow-hidden rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-500">
                {/* Badges */}
                <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5 items-start">
                  {product.tags.includes("High Demand") && (
                    <span className="bg-[#ffe8ed] text-[#d63f63] text-[9px] md:text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border border-[#fbdbe1]">High Demand</span>
                  )}
                  {product.tags.includes("Available in Bulk") && (
                    <span className="bg-[#eaf4ff] text-[#3b82f6] text-[9px] md:text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border border-[#d6eaff]">Available in Bulk</span>
                  )}
                  {product.tags.includes("Imported Stock") && (
                    <span className="bg-brand-nude text-brand-gold text-[9px] md:text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border border-brand-gold/30">Imported Stock</span>
                  )}
                </div>

                {/* Image Background */}
                <div className="absolute inset-0 bg-brand-light transform group-hover:scale-110 transition-transform duration-700 ease-out">
                   <Image src={product.image} alt={product.name} fill className="object-cover mix-blend-multiply" />
                </div>
                
                {/* Hover / Mobile Action */}
                <div className="absolute bottom-3 left-3 right-3 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20 md:block hidden">
                  <a 
                    href={`https://wa.me/9779800000000?text=${encodeURIComponent(`Hi, I'm interested in the wholesale details for ${product.name}.`)}`} 
                    target="_blank" rel="noopener noreferrer"
                    className="w-full py-2.5 bg-white/95 backdrop-blur-md text-brand-dark font-medium text-xs rounded-xl flex items-center justify-center gap-2 hover:bg-brand-dark hover:text-white transition-colors shadow-lg"
                  >
                    <MessageCircle size={14} /> Request Price
                  </a>
                </div>
              </div>
              
              <div className="px-1 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                     <p className="text-brand-gold text-[9px] md:text-[10px] uppercase tracking-widest font-semibold">{product.brand}</p>
                  </div>
                  <h3 className="text-brand-dark font-medium text-sm md:text-base mb-1 line-clamp-2 leading-snug">{product.name}</h3>
                  <p className="text-brand-muted text-[10px] md:text-xs">{product.category}</p>
                </div>
                
                <div className="mt-3 md:hidden">
                  <a 
                    href={`https://wa.me/9779800000000?text=${encodeURIComponent(`Hi, I'm interested in the wholesale details for ${product.name}.`)}`} 
                    target="_blank" rel="noopener noreferrer"
                    className="w-full py-2 bg-brand-dark text-white font-medium text-[10px] rounded-lg flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                  >
                    <MessageCircle size={12} /> Inquire Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/shop" className="inline-flex items-center justify-center px-8 md:px-10 py-3.5 bg-brand-dark text-white hover:bg-brand-gold transition-colors duration-300 rounded-full text-xs md:text-sm font-semibold tracking-wide shadow-lg shadow-brand-dark/10">
            View Complete Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
