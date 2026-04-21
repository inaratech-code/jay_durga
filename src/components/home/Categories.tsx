"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const categories = [
  { name: "Skincare", img: "/images/skincare.png", icon: "✨" },
  { name: "Makeup", img: "/images/makeup.png", icon: "💄" },
  { name: "Haircare", img: "/images/hero.png", icon: "🧴" }, // reusing hero.png as placeholder
  { name: "Fragrance", img: "/images/serum.png", icon: "🌸" }, // reusing serum.png
];

export default function Categories() {
  return (
    <section className="py-16 md:py-24 bg-brand-light">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex justify-between items-end mb-8 md:mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-brand-dark mb-3">Shop by <span className="font-semibold italic font-serif text-brand-gold">Category</span></h2>
            <p className="text-brand-muted text-sm md:text-base hidden sm:block">Curated essentials tailored for your unique beauty needs.</p>
          </div>
          <Link href="/shop" className="text-brand-dark hover:text-brand-gold flex items-center gap-1 text-sm font-semibold uppercase tracking-wider transition-colors shrink-0">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {/* Swipeable Container on Mobile */}
        <div className="flex overflow-x-auto pb-8 -mx-6 px-6 md:mx-0 md:px-0 gap-4 md:gap-6 hide-scrollbar snap-x">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="snap-start shrink-0 w-[240px] md:w-auto md:flex-1 group cursor-pointer"
            >
              <Link href={`/shop?cat=${cat.name.toLowerCase()}`}>
                <div className={`relative h-[300px] md:h-[350px] rounded-[2rem] overflow-hidden mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500`}>
                  <Image src={cat.img} alt={cat.name} fill className="object-cover" />
                  {/* Glassmorph Overlay */}
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[2px]"></div>
                  
                  {/* Decorative Icon */}
                  <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20 transform group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500">
                    {cat.icon}
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-lg md:text-xl font-medium text-brand-dark group-hover:text-brand-gold transition-colors">{cat.name}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
