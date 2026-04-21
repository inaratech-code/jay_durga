"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", role: "Salon Owner, Kathmandu", text: "Jay Durga Cosmetics has transformed my business. The 100% genuine products and reliable wholesale pricing ensure my clients always get the best.", rating: 5 },
  { name: "Rahul Shrestha", role: "Retail Shop Manager", text: "Fast delivery across Nepal and a very supportive B2B platform. The minimum order quantity is very reasonable for scaling our retail chain.", rating: 5 },
  { name: "Anjali Thapa", role: "Freelance Makeup Artist", text: "I source all my professional makeup kits from here. They stock up on the latest international launches before anyone else in Nepal.", rating: 4.5 },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-brand-pink/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
           <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">Real Feedback</span>
           <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-brand-dark mt-4">Trusted by <span className="font-semibold italic font-serif text-brand-gold">Partners</span></h2>
        </div>

        <div className="flex overflow-x-auto pb-8 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-3 gap-6 hide-scrollbar snap-x">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="snap-center shrink-0 w-[300px] md:w-auto bg-white p-8 rounded-3xl shadow-sm border border-brand-dark/5 relative"
            >
              <Quote className="absolute top-6 right-6 text-brand-pink opacity-50" size={40} />
              
              <div className="flex items-center gap-1 mb-6 text-brand-gold">
                 <Star size={16} className="fill-brand-gold" />
                 <Star size={16} className="fill-brand-gold" />
                 <Star size={16} className="fill-brand-gold" />
                 <Star size={16} className="fill-brand-gold" />
                 <Star size={16} className="fill-brand-gold" />
              </div>

              <p className="text-brand-muted font-light leading-relaxed mb-8">"{t.text}"</p>

              <div className="flex items-center gap-3">
                 <div className="w-12 h-12 bg-brand-nude rounded-full flex items-center justify-center text-brand-dark font-semibold">
                    {t.name.charAt(0)}
                 </div>
                 <div>
                    <h4 className="font-medium text-brand-dark text-sm">{t.name}</h4>
                    <p className="text-[10px] text-brand-muted uppercase tracking-wider">{t.role}</p>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
