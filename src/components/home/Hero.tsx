"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

const sliderImages = [
  { img: "/images/hero.png", label: "Skin Elixir" },
  { img: "/images/makeup.png", label: "Luxury Tints" },
  { img: "/images/serum.png", label: "Radiance Serum" },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((p) => (p + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-[100svh] flex items-center pt-24 pb-12 overflow-hidden bg-gradient-to-br from-brand-pink/60 via-brand-nude/40 to-white">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-brand-rose/30 to-brand-gold/10 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3"></div>
      
      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center relative z-10 h-full">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6 text-center lg:text-left mt-8 lg:mt-0"
        >
          <motion.span 
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
             className="text-xs md:text-sm font-semibold tracking-[0.2em] text-brand-gold uppercase bg-brand-gold/10 lg:w-fit py-1.5 px-3 rounded-full mx-auto lg:mx-0"
          >
            नेपालको Trusted Cosmetic Wholesaler
          </motion.span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-brand-dark">
            Authentic Beauty <br className="hidden md:block"/>
            <span className="font-semibold italic text-brand-gold">Distributed.</span>
          </h1>
          <p className="text-brand-muted text-base md:text-lg max-w-md mx-auto lg:mx-0 leading-relaxed font-light">
            Authentic international beauty brands available for wholesale distribution to retail shops, salons, and resellers across Nepal.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 lg:justify-start justify-center">
            <Link href="/brands" className="w-full sm:w-auto px-8 py-4 bg-brand-dark text-white rounded-full hover:bg-brand-gold shadow-[0_10px_40px_rgba(42,38,38,0.2)] transition-all duration-300 flex items-center justify-center gap-2 font-medium">
              View Brands <ArrowRight size={18} />
            </Link>
            <a href="https://wa.me/9779800000000?text=Hi,%20I'm%20interested%20in%20partnering%20for%20bulk%20orders." target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 bg-white/60 backdrop-blur-md border border-brand-dark/10 text-brand-dark rounded-full hover:bg-white hover:border-brand-dark/30 transition-all duration-300 flex items-center justify-center gap-2 font-medium">
              Contact for Bulk Orders <MessageCircle size={18} />
            </a>
          </div>
        </motion.div>

        {/* Animated Product Showcase / Slider */}
        <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] w-full flex justify-center items-center">
          {sliderImages.map((slide, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ 
                opacity: activeSlide === i ? 1 : 0, 
                scale: activeSlide === i ? 1 : 0.9,
                rotate: activeSlide === i ? 0 : -5,
                zIndex: activeSlide === i ? 20 : 10
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute w-[260px] sm:w-[320px] h-[360px] sm:h-[460px] rounded-[2rem] overflow-hidden shadow-2xl border border-white/50 flex flex-col bg-white"
            >
               <div className="flex-1 relative flex items-center justify-center">
                  <Image src={slide.img} alt={slide.label} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent"></div>
               </div>
               <div className="h-20 bg-white/80 backdrop-blur-xl absolute bottom-0 w-full flex items-center justify-center border-t border-white/40 shadow-inner z-20">
                  <p className="font-medium text-brand-dark tracking-wide">{slide.label}</p>
               </div>
            </motion.div>
          ))}
          
          {/* Slider Controls */}
          <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 flex gap-2 z-30">
            {sliderImages.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setActiveSlide(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${activeSlide === i ? 'w-6 bg-brand-gold' : 'bg-brand-dark/20'}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
