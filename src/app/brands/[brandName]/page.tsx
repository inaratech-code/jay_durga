"use client";

import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

// Mock database
const brandData: Record<string, { name: string, desc: string, products: any[] }> = {
  "loreal": {
    name: "L'Oréal Paris",
    desc: "A globally recognized beauty brand providing premium, scientifically advanced skincare and luxurious makeup tailored for modern elegance.",
    products: [
      { id: 101, name: "Hyaluronic Acid Glow Serum", category: "Serum", image: "/images/serum.png", tags: ["High Demand"] },
      { id: 102, name: "Revitalift Crystal Micro-Essence", category: "Essence", image: "/images/skincare.png", tags: ["Available in Bulk"] },
      { id: 103, name: "Infallible Matte Cover Foundation", category: "Makeup", image: "/images/makeup.png", tags: ["Imported Stock"] }
    ]
  },
  "maybelline": {
    name: "Maybelline",
    desc: "New York's finest trend-setting cosmetics brand offering high-performance, accessible makeup for professionals and everyday consumers alike.",
    products: [
      { id: 201, name: "Fit Me Matte Foundation", category: "Makeup", image: "/images/makeup.png", tags: ["Available in Bulk", "High Demand"] },
      { id: 202, name: "SuperStay Matte Ink", category: "Lips", image: "/images/hero.png", tags: ["Available in Bulk"] },
    ]
  }
};

export default function BrandShowcase() {
  const params = useParams();
  const brandId = params.brandName as string;
  
  const brand = brandData[brandId] || {
    name: brandId.toUpperCase(),
    desc: "Official brand inventory loading or temporarily restricted. Contact us for the complete catalog.",
    products: [
        { id: 991, name: "Luxury Essential 01", category: "Skin", image: "/images/hero.png", tags: ["Available in Bulk"] },
        { id: 992, name: "Luxury Essential 02", category: "Makeup", image: "/images/makeup.png", tags: ["Imported Stock"] },
    ]
  };

  return (
    <div className="pt-24 pb-20 md:pt-32 min-h-screen bg-white">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16 md:mb-24">
           <Link href="/brands" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-muted hover:text-brand-dark transition-colors mb-8">
              <ArrowLeft size={16} /> Back to Brands
           </Link>
           
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
           >
              <h1 className="text-5xl md:text-7xl font-light text-brand-dark mb-6">{brand.name}</h1>
              <p className="text-lg md:text-xl text-brand-muted font-light leading-relaxed border-l-2 border-brand-gold pl-6">
                 {brand.desc}
              </p>
           </motion.div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {brand.products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative flex flex-col"
            >
              <div className="relative aspect-[3/4] mb-4 bg-brand-light overflow-hidden rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-500">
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
                    href={`https://wa.me/9779800000000?text=${encodeURIComponent(`Hi, I'm interested in wholesale details for ${brand.name} - ${product.name}.`)}`} 
                    target="_blank" rel="noopener noreferrer"
                    className="w-full py-3 bg-white/95 backdrop-blur-md text-brand-dark font-medium text-xs rounded-xl flex items-center justify-center gap-2 hover:bg-brand-dark hover:text-white transition-colors shadow-lg"
                  >
                    <MessageCircle size={14} /> Request Price
                  </a>
                </div>
              </div>
              
              <div className="px-1 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                     <p className="text-brand-gold text-[9px] md:text-[10px] uppercase tracking-widest font-semibold">{brand.name}</p>
                  </div>
                  <h3 className="text-brand-dark font-medium text-sm md:text-lg mb-1 leading-snug">{product.name}</h3>
                  <p className="text-brand-muted text-xs">{product.category}</p>
                </div>
                
                <div className="mt-3 md:hidden">
                  <a 
                    href={`https://wa.me/9779800000000?text=${encodeURIComponent(`Hi, I'm interested in wholesale details for ${brand.name} - ${product.name}.`)}`} 
                    target="_blank" rel="noopener noreferrer"
                    className="w-full py-2.5 bg-brand-dark text-white font-medium text-xs rounded-lg flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                  >
                    <MessageCircle size={14} /> Inquire Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
