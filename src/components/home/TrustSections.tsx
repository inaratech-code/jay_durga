"use client";

import { motion } from "framer-motion";
import { ShieldCheck, TrendingUp, Handshake, CheckCircle2 } from "lucide-react";

export default function TrustSections() {
  return (
    <section className="py-20 md:py-32 bg-brand-light relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-rose/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-gold/10 blur-[80px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
            
            <div className="grid lg:grid-cols-2 gap-16 md:gap-24 mb-24">
                {/* Why Choose Us */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                    <span className="text-brand-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Our Commitment</span>
                    <h2 className="text-3xl md:text-4xl font-light text-brand-dark mb-8">Why <span className="font-semibold italic font-serif">Choose Us?</span></h2>
                    
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0 text-brand-gold border border-brand-pink/50">
                                <ShieldCheck size={24} strokeWidth={1.5} />
                            </div>
                            <div>
                                <h4 className="text-lg font-medium text-brand-dark mb-1">100% Authentic Products</h4>
                                <p className="text-sm text-brand-muted leading-relaxed">We source directly from manufacturers and authorized global distributors to guarantee genuine quality.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0 text-brand-gold border border-brand-pink/50">
                                <Handshake size={24} strokeWidth={1.5} />
                            </div>
                            <div>
                                <h4 className="text-lg font-medium text-brand-dark mb-1">Trusted Supplier in Nepal</h4>
                                <p className="text-sm text-brand-muted leading-relaxed">Building long-term partnerships with hundreds of active resellers across major Nepalese cities.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0 text-brand-gold border border-brand-pink/50">
                                <TrendingUp size={24} strokeWidth={1.5} />
                            </div>
                            <div>
                                <h4 className="text-lg font-medium text-brand-dark mb-1">Bulk Supply Capability</h4>
                                <p className="text-sm text-brand-muted leading-relaxed">Optimized logistics and stock availability allowing you to secure wholesale volume instantly.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Who We Serve */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white p-8 md:p-12 rounded-[2rem] border border-brand-pink/50 shadow-[0_10px_40px_rgba(0,0,0,0.02)]"
                >
                    <h2 className="text-2xl md:text-3xl font-light text-brand-dark mb-8">Who We <span className="font-semibold italic font-serif text-brand-gold">Serve</span></h2>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-3 border-b border-brand-pink pb-4 text-brand-dark font-medium">
                            <CheckCircle2 size={20} className="text-brand-gold" /> High-End Retail Shops
                        </li>
                        <li className="flex items-center gap-3 border-b border-brand-pink pb-4 text-brand-dark font-medium">
                            <CheckCircle2 size={20} className="text-brand-gold" /> Professional Beauty Salons
                        </li>
                        <li className="flex items-center gap-3 border-b border-brand-pink pb-4 text-brand-dark font-medium">
                            <CheckCircle2 size={20} className="text-brand-gold" /> Clinical Dermatologists
                        </li>
                        <li className="flex items-center gap-3 text-brand-dark font-medium">
                            <CheckCircle2 size={20} className="text-brand-gold" /> Verified Resellers & Distributors
                        </li>
                    </ul>
                    
                    <div className="mt-10 p-6 bg-brand-pink/30 rounded-2xl border border-brand-pink text-center">
                        <p className="text-sm text-brand-muted font-medium mb-3">Looking to grow your business?</p>
                        <a 
                            href="https://wa.me/9779800000000?text=I'd%20like%20to%20apply%20as%20a%20B2B%20client." 
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-6 py-3 bg-brand-dark text-white hover:bg-brand-gold transition-colors text-xs uppercase tracking-wider font-bold rounded-xl"
                        >
                            Apply For B2B Account
                        </a>
                    </div>
                </motion.div>
            </div>
            
        </div>
    </section>
  );
}
