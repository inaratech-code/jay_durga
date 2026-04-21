"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-brand-rose font-medium tracking-widest uppercase text-xs mb-4 block">Our Story</span>
            <h1 className="text-4xl md:text-5xl font-light text-brand-dark mb-6">
              Nepal&apos;s Most Trusted <br/><span className="font-semibold italic">Cosmetics Supply</span> Network.
            </h1>
            <div className="text-brand-muted space-y-4 font-light text-lg">
              <p>
                Founded with a mission to bring authentic, high-quality beauty products to the Nepalese market, Jay Durga Cosmetics has grown into a premier wholesale distribution company. 
              </p>
              <p>
                We bridge the gap between global brands and local consumers by supplying retailers, salons, and individual customers across the country. Our focus is on absolute authenticity, competitive pricing, and building long-lasting partnerships with our B2B clients.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-6 mt-12 border-t border-brand-dark/10 pt-8">
              <div>
                <p className="text-3xl font-light text-brand-dark">500+</p>
                <p className="text-xs text-brand-muted uppercase tracking-wider font-medium mt-1">Retail Partners</p>
              </div>
              <div>
                <p className="text-3xl font-light text-brand-dark">20+</p>
                <p className="text-xs text-brand-muted uppercase tracking-wider font-medium mt-1">Global Brands</p>
              </div>
              <div>
                <p className="text-3xl font-light text-brand-dark">100%</p>
                <p className="text-xs text-brand-muted uppercase tracking-wider font-medium mt-1">Authenticity</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-brand-light relative z-10 overflow-hidden">
               <div className="absolute inset-0 bg-brand-rose/10" />
               <div className="absolute inset-0 flex items-center justify-center p-12 text-center text-brand-dark/40 italic font-light text-2xl">
                 &quot;Providing genuine beauty products to every household in Nepal.&quot;
               </div>
            </div>
            {/* Design Element */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-brand-rose/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
