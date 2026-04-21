"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, MessageCircle } from "lucide-react";
import Image from "next/image";

// Mock Data without prices
const products = [
  { id: 1, name: "Hyaluronic Acid Glow Serum", brand: "L'Oréal Paris", category: "Skincare", image: "/images/serum.png", tags: ["High Demand"] },
  { id: 2, name: "Fit Me Matte Foundation", brand: "Maybelline", category: "Makeup", image: "/images/makeup.png", tags: ["Available in Bulk", "Imported Stock"] },
  { id: 3, name: "Vitamin C Brightening Wash", brand: "Garnier", category: "Skincare", image: "/images/skincare.png", tags: ["Available in Bulk"] },
  { id: 4, name: "Lumi Cream Moisturizer", brand: "Lakmé", category: "Skincare", image: "/images/hero.png", tags: ["Imported Stock"] },
  { id: 5, name: "Color Riche Matte Lipstick", brand: "L'Oréal Paris", category: "Makeup", image: "/images/makeup.png", tags: ["Available in Bulk"] },
  { id: 6, name: "Micellar Water Sensitive Skin", brand: "Garnier", category: "Skincare", image: "/images/skincare.png", tags: ["High Demand"] },
];

const categories = ["All", "Skincare", "Makeup", "Haircare", "Personal Care"];
const brands = ["All", "L'Oréal Paris", "Maybelline", "Lakmé", "Garnier", "Lotus Herbals"];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeBrand, setActiveBrand] = useState("All");

  const filteredProducts = products.filter(p => {
    if (activeCategory !== "All" && p.category !== activeCategory) return false;
    if (activeBrand !== "All" && p.brand !== activeBrand) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Header */}
      <div className="bg-white py-16 mt-20 border-b border-brand-pink/50">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-light text-brand-dark mb-4">
            Product <span className="font-semibold italic font-serif text-brand-gold">Collection</span>
          </h1>
          <p className="text-brand-muted max-w-xl mx-auto font-light">
            Browse our complete catalog of premium cosmetics available for wholesale distribution.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-28 flex flex-col gap-8 bg-white p-6 rounded-[2rem] border border-brand-pink/50 shadow-sm">
            
            {/* Categories */}
            <div>
              <h3 className="text-sm font-semibold tracking-widest uppercase mb-4 flex items-center gap-2"><Filter size={16}/> Category</h3>
              <ul className="flex flex-col gap-3">
                {categories.map(cat => (
                  <li key={cat}>
                    <button 
                      onClick={() => setActiveCategory(cat)}
                      className={`text-sm transition-colors text-left w-full ${activeCategory === cat ? "text-brand-gold font-medium" : "text-brand-muted hover:text-brand-dark"}`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brands */}
            <div className="pt-6 border-t border-brand-pink/50">
              <h3 className="text-sm font-semibold tracking-widest uppercase mb-4">Brand</h3>
              <ul className="flex flex-col gap-3">
                {brands.map(brand => (
                  <li key={brand}>
                    <button 
                      onClick={() => setActiveBrand(brand)}
                      className={`text-sm transition-colors text-left w-full ${activeBrand === brand ? "text-brand-gold font-medium" : "text-brand-muted hover:text-brand-dark"}`}
                    >
                      {brand}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm font-medium text-brand-muted">Showing {filteredProducts.length} items</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative flex flex-col bg-white rounded-2xl md:rounded-[2rem] border border-brand-pink/30 shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] p-3 md:p-4 transition-all duration-500 overflow-hidden"
              >
                <div className="relative aspect-[4/5] md:aspect-square mb-4 bg-brand-light overflow-hidden rounded-xl md:rounded-2xl">
                  {/* Badges */}
                  <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5 items-start">
                    {product.tags.includes("High Demand") && (
                      <span className="bg-[#ffe8ed] text-[#d63f63] text-[9px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border border-[#fbdbe1]">High Demand</span>
                    )}
                    {product.tags.includes("Available in Bulk") && (
                      <span className="bg-[#eaf4ff] text-[#3b82f6] text-[9px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border border-[#d6eaff]">Available in Bulk</span>
                    )}
                    {product.tags.includes("Imported Stock") && (
                      <span className="bg-brand-nude text-brand-gold text-[9px] uppercase tracking-wider font-bold px-2 py-1 rounded-full border border-brand-gold/30">Imported Stock</span>
                    )}
                  </div>

                  {/* Image */}
                  <div className="absolute inset-0 bg-brand-light transform group-hover:scale-110 transition-transform duration-700 ease-out">
                     <Image src={product.image} alt={product.name} fill className="object-cover mix-blend-multiply" />
                  </div>
                  
                  {/* Hover Desktop CTA */}
                  <div className="absolute bottom-3 left-3 right-3 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20 hidden md:block">
                     <a 
                       href={`https://wa.me/9779800000000?text=${encodeURIComponent(`Hi, I'd like to request the wholesale price for ${product.brand} - ${product.name}.`)}`} 
                       target="_blank" rel="noopener noreferrer"
                       className="w-full py-2.5 bg-brand-dark text-white font-medium text-xs rounded-xl flex items-center justify-center gap-2 hover:bg-brand-gold hover:text-brand-dark transition-colors shadow-lg"
                     >
                       <MessageCircle size={14} /> Request Price
                     </a>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-brand-gold text-[9px] md:text-[10px] uppercase tracking-widest font-semibold mb-1">{product.brand}</p>
                    <h3 className="text-brand-dark font-medium text-sm md:text-base leading-snug line-clamp-2">{product.name}</h3>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-brand-pink/50 flex flex-col gap-2">
                     <span className="text-brand-muted text-[10px] md:text-xs">Category: {product.category}</span>
                     
                     {/* Mobile Button CTA */}
                     <a 
                       href={`https://wa.me/9779800000000?text=${encodeURIComponent(`Hi, I'd like to request the wholesale price for ${product.brand} - ${product.name}.`)}`} 
                       target="_blank" rel="noopener noreferrer"
                       className="md:hidden w-full py-2 bg-brand-light border border-brand-pink text-brand-dark font-semibold text-[10px] rounded-lg flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                     >
                        Request Price
                     </a>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {filteredProducts.length === 0 && (
              <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-brand-pink/50">
                <p className="text-brand-muted font-light mb-4">No products found matching your highly specific criteria.</p>
                <button 
                  onClick={() => { setActiveCategory("All"); setActiveBrand("All"); }}
                  className="px-6 py-2 bg-brand-light text-brand-dark rounded-full text-xs font-semibold tracking-wide"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
