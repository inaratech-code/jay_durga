"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Brands", path: "/brands" },
    { name: "Products", path: "/shop" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ease-out border-b
          ${isScrolled 
            ? "bg-white/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.03)] border-brand-pink/60 py-2" 
            : "bg-white/60 backdrop-blur-md border-transparent py-4"
          }
        `}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center h-16 md:h-20 transition-all duration-300">
          
          {/* Logo */}
          <Link 
            href="/" 
            className="text-2xl md:text-[1.75rem] font-light tracking-[0.15em] text-brand-dark flex items-baseline hover:opacity-75 transition-opacity"
          >
            JAY DURGA <span className="text-brand-gold text-4xl leading-[0] ml-1">.</span>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-12 text-sm font-medium tracking-wide">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.path} 
                className="group relative text-brand-dark hover:text-brand-gold transition-colors py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ease-out"></span>
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4 md:gap-8">
            <button className="text-brand-dark hover:text-brand-gold hover:scale-110 transition-all duration-300">
              <Search size={22} strokeWidth={1.5} />
            </button>
            <a 
              href="https://wa.me/9779800000000" 
              target="_blank" rel="noopener noreferrer"
              className="hidden md:block text-brand-dark hover:text-green-500 hover:scale-110 transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>
            </a>
            
            <Link 
              href="/contact" 
              className="hidden md:flex px-7 py-3 bg-brand-dark text-white rounded-full hover:bg-brand-gold transition-colors duration-300 text-xs font-semibold uppercase tracking-widest shadow-[0_4px_15px_rgba(42,38,38,0.1)] hover:shadow-[0_4px_20px_rgba(212,175,55,0.2)]"
            >
              Contact Now
            </Link>

            {/* Mobile Hamburger (Right) */}
            <button 
               onClick={() => setIsMobileMenuOpen(true)}
               className="md:hidden text-brand-dark p-2 text-brand-dark hover:text-brand-gold transition-colors"
               aria-label="Open Menu"
            >
               <Menu size={26} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
             {/* Backdrop */}
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.3 }}
               onClick={() => setIsMobileMenuOpen(false)}
               className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-[60] md:hidden"
             />

             {/* Slide Menu */}
             <motion.div 
               initial={{ x: "100%" }}
               animate={{ x: 0 }}
               exit={{ x: "100%" }}
               transition={{ type: "spring", damping: 25, stiffness: 200 }}
               className="fixed top-0 right-0 w-[85%] max-w-[360px] h-full bg-brand-light shadow-2xl z-[70] md:hidden flex flex-col"
             >
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-brand-pink/50 bg-white">
                   <span className="text-xl font-light tracking-[0.1em] text-brand-dark">MENU</span>
                   <button 
                     onClick={() => setIsMobileMenuOpen(false)}
                     className="p-2 -mr-2 text-brand-muted hover:text-brand-rose transition-colors bg-brand-light rounded-full"
                   >
                      <X size={24} strokeWidth={1.5} />
                   </button>
                </div>

                {/* Nav Links */}
                <div className="flex flex-col py-8 px-8 gap-6 flex-1 bg-white">
                   {navLinks.map((link) => (
                      <Link 
                        key={link.name} 
                        href={link.path} 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-2xl font-light text-brand-dark hover:text-brand-gold transition-colors border-b border-brand-pink/30 pb-4"
                      >
                         {link.name}
                      </Link>
                   ))}
                </div>

                {/* Footer Action */}
                <div className="p-8 bg-[#faf8f7] border-t border-brand-pink/50">
                   <p className="text-xs uppercase tracking-widest text-brand-muted mb-4 font-medium">Connect With Us</p>
                   <a 
                      href="https://wa.me/9779800000000" 
                      target="_blank" rel="noopener noreferrer"
                      className="w-full py-4 bg-[#25D366] text-white rounded-xl flex items-center justify-center gap-3 font-semibold text-sm shadow-lg shadow-[#25D366]/20 hover:scale-[1.02] transition-transform"
                   >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>
                      Chat on WhatsApp
                   </a>
                </div>
             </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
