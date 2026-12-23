"use client";

import { Phone, MessageCircle } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";

export function ConversionWidgets({
  whatsappMessage,
}: {
  whatsappMessage?: string;
}) {
  const waUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <>
      {/* Desktop Floating Bright WhatsApp Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-[#D9A62E] border border-[#F5D782] px-5 py-3 text-sm font-semibold text-[#1E293B] shadow-lg hover:bg-[#F5D782] transition-colors"
      >
        <MessageCircle className="h-5 w-5 text-[#1E3A5F]" aria-hidden="true" />
        <span>WhatsApp Us</span>
      </a>

      {/* Mobile Sticky Bottom Contact Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 flex md:hidden border-t border-[#E7DFCE] bg-white shadow-[0_-4px_20px_rgba(30,58,95,0.08)]">
        <a
          href={BUSINESS.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 py-3.5 text-sm font-semibold text-[#1E3A5F] border-r border-[#E7DFCE] active:bg-[#FAF7F0]"
        >
          <Phone className="h-4 w-4 text-[#D9A62E]" aria-hidden="true" />
          Call Now
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 bg-[#D9A62E] py-3.5 text-sm font-semibold text-[#1E293B] active:bg-[#F5D782]"
        >
          <MessageCircle className="h-4 w-4 text-[#1E3A5F]" aria-hidden="true" />
          WhatsApp Quote
        </a>
      </div>
    </>
  );
}
