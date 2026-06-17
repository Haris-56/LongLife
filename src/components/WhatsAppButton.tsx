"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const whatsappNumber = "923004654332";
  const defaultMessage = "Hi, I visited your website and would like to inquire about air compressor parts.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-emerald-300"
      aria-label="Chat on WhatsApp"
    >
      {/* Outer pulse effect */}
      <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25" />
      
      {/* Tooltip */}
      <span className="absolute right-16 scale-0 group-hover:scale-100 transition-all duration-200 origin-right bg-zinc-950 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow whitespace-nowrap">
        Chat with Sales Desk
      </span>
      
      <MessageCircle className="h-7 w-7 fill-white stroke-[1.5]" />
    </a>
  );
}
