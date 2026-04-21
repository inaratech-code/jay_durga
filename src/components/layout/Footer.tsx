import Link from "next/link";
import { MapPin, Phone, Mail, Globe, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
        
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="text-3xl font-semibold tracking-tighter">
            JAY DURGA <span className="text-brand-rose">.</span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed">
            Nepal&apos;s trusted cosmetics wholesaler. Delivering premium authentic beauty brands to retailers and individuals across the country.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-rose transition-colors"><Globe size={18} /></a>
            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-rose transition-colors"><MessageCircle size={18} /></a>
            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-rose transition-colors"><Mail size={18} /></a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-lg font-medium mb-6">Quick Links</h4>
          <ul className="flex flex-col gap-3 text-white/70 text-sm">
            <li><Link href="/shop" className="hover:text-brand-rose transition-colors">Shop All</Link></li>
            <li><Link href="/brands" className="hover:text-brand-rose transition-colors">Our Brands</Link></li>
            <li><Link href="/b2b" className="hover:text-brand-rose transition-colors">Wholesale Partner</Link></li>
            <li><Link href="/about" className="hover:text-brand-rose transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-brand-rose transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-lg font-medium mb-6">Categories</h4>
          <ul className="flex flex-col gap-3 text-white/70 text-sm">
            <li><Link href="/shop?cat=skincare" className="hover:text-brand-rose transition-colors">Skincare</Link></li>
            <li><Link href="/shop?cat=makeup" className="hover:text-brand-rose transition-colors">Makeup</Link></li>
            <li><Link href="/shop?cat=haircare" className="hover:text-brand-rose transition-colors">Haircare</Link></li>
            <li><Link href="/shop?cat=personal" className="hover:text-brand-rose transition-colors">Personal Care</Link></li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="text-lg font-medium mb-6">Contact Us</h4>
          <ul className="flex flex-col gap-4 text-white/70 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-rose shrink-0 mt-0.5" />
              <span>Kathmandu, Nepal <br/>(Main Wholesale Center)</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-rose shrink-0" />
              <span>+977 1-4XXXXXX<br/>+977 98XXXXXXXX (WhatsApp)</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-rose shrink-0" />
              <span>sales@jaydurgacosmetics.com.np</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
        <p>&copy; {new Date().getFullYear()} Jay Durga Cosmetics. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Built with precision and care.</p>
      </div>
    </footer>
  );
}
