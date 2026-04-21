"use client";

import { motion } from "framer-motion";
import { CheckCircle, Truck, PackageCheck, HeadphonesIcon } from "lucide-react";

export default function WholesalePage() {
  return (
    <div className="bg-brand-light min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16">
        
        {/* Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-brand-rose font-medium tracking-widest uppercase text-xs mb-2 block">Partner With Us</span>
          <h1 className="text-4xl md:text-5xl font-light text-brand-dark mb-6">
            Wholesale <span className="font-semibold italic">Registration</span>
          </h1>
          <p className="text-brand-muted mb-10 leading-relaxed font-light text-lg">
            Jay Durga Cosmetics is Nepal&apos;s leading B2B distributor for top-tier beauty brands. Join our network of over 500+ retailers and salons to access bulk pricing, authentic inventory, and reliable logistics.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            <div className="flex gap-4">
               <div className="mt-1"><PackageCheck className="text-brand-rose" size={24} /></div>
               <div>
                 <h4 className="font-medium text-brand-dark mb-1">Low MOQ</h4>
                 <p className="text-sm text-brand-muted">Start with minimum order quantities that fit your salon or retail scale.</p>
               </div>
            </div>
            <div className="flex gap-4">
               <div className="mt-1"><CheckCircle className="text-brand-rose" size={24} /></div>
               <div>
                 <h4 className="font-medium text-brand-dark mb-1">100% Authentic</h4>
                 <p className="text-sm text-brand-muted">Sourced directly from authorized manufacturers and brands.</p>
               </div>
            </div>
            <div className="flex gap-4">
               <div className="mt-1"><Truck className="text-brand-rose" size={24} /></div>
               <div>
                 <h4 className="font-medium text-brand-dark mb-1">Nepal-Wide Delivery</h4>
                 <p className="text-sm text-brand-muted">Secure and fast transit across all major cities in Nepal.</p>
               </div>
            </div>
            <div className="flex gap-4">
               <div className="mt-1"><HeadphonesIcon className="text-brand-rose" size={24} /></div>
               <div>
                 <h4 className="font-medium text-brand-dark mb-1">Dedicated Rep</h4>
                 <p className="text-sm text-brand-muted">Get a personal sales representative for your business needs.</p>
               </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bg-white p-8 md:p-10 shadow-xl border border-brand-dark/5">
            <h3 className="text-2xl font-light mb-6 text-brand-dark">Retailer Application</h3>
            <form className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col gap-1">
                  <label className="text-xs uppercase tracking-wider text-brand-muted font-medium">First Name</label>
                  <input type="text" className="border-b border-brand-dark/20 py-2 focus:outline-none focus:border-brand-rose bg-transparent transition-colors" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs uppercase tracking-wider text-brand-muted font-medium">Last Name</label>
                  <input type="text" className="border-b border-brand-dark/20 py-2 focus:outline-none focus:border-brand-rose bg-transparent transition-colors" />
                </div>
              </div>
              
              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase tracking-wider text-brand-muted font-medium">Business Name (Shop / Clinic / Salon)</label>
                <input type="text" className="border-b border-brand-dark/20 py-2 focus:outline-none focus:border-brand-rose bg-transparent transition-colors" />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col gap-1">
                  <label className="text-xs uppercase tracking-wider text-brand-muted font-medium">PAN / VAT Number</label>
                  <input type="text" className="border-b border-brand-dark/20 py-2 focus:outline-none focus:border-brand-rose bg-transparent transition-colors" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs uppercase tracking-wider text-brand-muted font-medium">Phone Number</label>
                  <input type="tel" className="border-b border-brand-dark/20 py-2 focus:outline-none focus:border-brand-rose bg-transparent transition-colors" />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase tracking-wider text-brand-muted font-medium">City / Address</label>
                <input type="text" className="border-b border-brand-dark/20 py-2 focus:outline-none focus:border-brand-rose bg-transparent transition-colors" />
              </div>

              <div className="flex flex-col gap-1 mt-2">
                <label className="text-xs uppercase tracking-wider text-brand-muted font-medium mb-2">Primary Interest</label>
                <div className="flex flex-wrap gap-3">
                  {['Skincare', 'Makeup', 'Haircare', 'Personal Care'].map(item => (
                    <label key={item} className="flex items-center gap-2 text-sm text-brand-dark cursor-pointer">
                      <input type="checkbox" className="accent-brand-rose" /> {item}
                    </label>
                  ))}
                </div>
              </div>

              <button type="button" className="w-full bg-brand-dark text-white font-medium py-4 mt-6 hover:bg-brand-rose hover:text-brand-dark transition-colors duration-300">
                Submit Application
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
