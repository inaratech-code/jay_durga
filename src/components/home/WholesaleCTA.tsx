"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function WholesaleCTA() {
  return (
    <section className="py-24 bg-brand-dark text-white relative overflow-hidden rounded-t-[3rem]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-gold/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-gold font-semibold tracking-widest uppercase text-xs mb-4 inline-block bg-brand-gold/20 px-3 py-1 rounded-full">B2B Partnership</span>
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-light leading-[1.2] mb-6">
            Partner With Us For <br /><span className="font-semibold italic font-serif text-brand-gold">Bulk Cosmetic Supply</span>.
          </h2>
          <p className="text-white/70 text-lg mb-10 max-w-lg font-light leading-relaxed">
            Elevate your retail or salon experience with 100% authentic inventory, rapid local delivery, and premium B2B discounts.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
                <CheckCircle2 size={24} className="text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-white mb-1">Authentic Products</h4>
                  <p className="text-xs text-white/50">Directly sourced globally</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
                <CheckCircle2 size={24} className="text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-white mb-1">Best Wholesale Prices</h4>
                  <p className="text-xs text-white/50">Low MOQs & high margins</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
                <CheckCircle2 size={24} className="text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-white mb-1">Fast Delivery in Nepal</h4>
                  <p className="text-xs text-white/50">Safe & secure logistics</p>
                </div>
              </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/b2b" className="px-8 py-4 bg-brand-gold text-brand-dark font-semibold rounded-full shadow-[0_10px_40px_rgba(212,175,55,0.2)] transition-transform duration-300 hover:scale-105 flex items-center justify-center gap-2">
              Register as Retailer <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>

        {/* Visual Decoration */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="relative flex justify-center"
        >
           <div className="w-[300px] h-[400px] rounded-[3rem] bg-brand-white/5 border border-brand-gold/30 backdrop-blur-xl relative flex flex-col justify-end p-8 overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-t from-brand-gold/20 via-transparent to-transparent"></div>
               <div className="w-full h-full bg-white/10 backdrop-blur-lg absolute inset-0 transform rotate-6 scale-110 rounded-[3rem]"></div>
               <div className="relative z-10">
                 <p className="text-brand-gold text-sm font-semibold tracking-widest uppercase mb-2">Grow With Us</p>
                 <h3 className="text-2xl font-light text-white">Join Nepal's premier beauty distribution network.</h3>
               </div>
           </div>
        </motion.div>

      </div>
    </section>
  );
}
