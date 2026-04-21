"use client";

import Link from "next/link";
import { Home, Layers, Phone } from "lucide-react";

export default function MobileNav() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-lg border-t border-brand-pink pb-safe z-40 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.03)] p-3 px-8">
      <div className="flex justify-between items-center pb-2">
        
        <Link href="/" className="flex flex-col items-center gap-1 text-brand-muted hover:text-brand-gold transition-colors w-16">
          <Home size={22} strokeWidth={1.5} />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        
        <Link href="/brands" className="flex flex-col items-center gap-1 text-brand-muted hover:text-brand-gold transition-colors w-16">
          <Layers size={22} strokeWidth={1.5} />
          <span className="text-[10px] font-medium">Brands</span>
        </Link>
        
        <Link href="/contact" className="flex flex-col items-center gap-1 text-brand-muted hover:text-brand-gold transition-colors w-16">
          <Phone size={22} strokeWidth={1.5} />
          <span className="text-[10px] font-medium">Contact</span>
        </Link>

      </div>
    </div>
  );
}
