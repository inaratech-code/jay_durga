"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-brand-light min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-light text-brand-dark mb-4">
            Get in <span className="font-semibold italic">Touch</span>
          </h1>
          <p className="text-brand-muted">
            Have questions about our wholesale prices, product authenticity, or delivery? Our team is ready to help you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white p-8 shadow-sm flex items-start gap-4 border border-brand-dark/5">
               <div className="w-12 h-12 bg-brand-rose/20 rounded-full flex items-center justify-center text-brand-rose shrink-0">
                  <MapPin />
               </div>
               <div>
                  <h3 className="font-semibold text-brand-dark mb-1">Our Location</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">New Road, Kathmandu<br/>Nepal (Main Wholesale Center)</p>
               </div>
            </div>

            <div className="bg-white p-8 shadow-sm flex items-start gap-4 border border-brand-dark/5">
               <div className="w-12 h-12 bg-brand-rose/20 rounded-full flex items-center justify-center text-brand-rose shrink-0">
                  <Phone />
               </div>
               <div>
                  <h3 className="font-semibold text-brand-dark mb-1">Contact Numbers</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">Sales: +977 1-4XXXXXX<br/>WhatsApp: +977 98XXXXXXXX</p>
               </div>
            </div>

            <div className="bg-white p-8 shadow-sm flex items-start gap-4 border border-brand-dark/5">
               <div className="w-12 h-12 bg-brand-rose/20 rounded-full flex items-center justify-center text-brand-rose shrink-0">
                  <Mail />
               </div>
               <div>
                  <h3 className="font-semibold text-brand-dark mb-1">Email Address</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">sales@jaydurgacosmetics.com.np<br/>info@jaydurgacosmetics.com.np</p>
               </div>
            </div>

            <div className="bg-white p-8 shadow-sm flex items-start gap-4 border border-brand-dark/5">
               <div className="w-12 h-12 bg-brand-rose/20 rounded-full flex items-center justify-center text-brand-rose shrink-0">
                  <Clock />
               </div>
               <div>
                  <h3 className="font-semibold text-brand-dark mb-1">Working Hours</h3>
                  <p className="text-brand-muted text-sm leading-relaxed">Sunday - Friday: 10:00 AM - 6:00 PM<br/>Saturday: Closed</p>
               </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 shadow-sm border border-brand-dark/5 h-full">
              <h3 className="text-2xl font-light text-brand-dark mb-8">Send us a Message</h3>
              <form className="flex flex-col gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-wider text-brand-muted font-medium">Full Name</label>
                    <input type="text" className="bg-brand-light px-4 py-3 border border-transparent focus:border-brand-rose focus:outline-none transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-wider text-brand-muted font-medium">Email Address</label>
                    <input type="email" className="bg-brand-light px-4 py-3 border border-transparent focus:border-brand-rose focus:outline-none transition-colors" />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-wider text-brand-muted font-medium">Subject</label>
                  <select className="bg-brand-light px-4 py-3 border border-transparent focus:border-brand-rose focus:outline-none transition-colors text-brand-dark">
                    <option>Retail Order Inquiry</option>
                    <option>Wholesale / Bulk Order Inquiry</option>
                    <option>Product Authenticity / Claims</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-wider text-brand-muted font-medium">Message</label>
                  <textarea rows={5} className="bg-brand-light px-4 py-3 border border-transparent focus:border-brand-rose focus:outline-none transition-colors resize-none"></textarea>
                </div>

                <button type="button" className="self-start px-10 py-4 bg-brand-dark text-white font-medium hover:bg-brand-rose hover:text-brand-dark transition-colors duration-300">
                  Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
