"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a 
      href="https://wa.me/9779800000000" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-24 md:bottom-8 right-6 z-40 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
    >
      <MessageCircle size={30} fill="currentColor" />
    </a>
  );
}
