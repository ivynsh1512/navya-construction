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
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-[#071D38] border border-[#D9A62E] px-5 py-3 text-sm font-semibold text-white shadow-xl hover:bg-[#0B2748] transition-colors"
      >
        <MessageCircle className="h-5 w-5 text-[#F0C66B]" aria-hidden="true" />
        <span>WhatsApp Us</span>
      </a>

      {/* Mobile Sticky Bottom Contact Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 flex md:hidden border-t border-[#E5E0D3] bg-white shadow-[0_-4px_20px_rgba(7,29,56,0.08)]">
        <a
          href={BUSINESS.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 py-3.5 text-sm font-semibold text-[#071D38] border-r border-[#E5E0D3] active:bg-[#F8F5EC]"
        >
          <Phone className="h-4 w-4 text-[#D9A62E]" aria-hidden="true" />
          Call Now
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 bg-[#071D38] py-3.5 text-sm font-semibold text-white active:bg-[#0B2748]"
        >
          <MessageCircle className="h-4 w-4 text-[#F0C66B]" aria-hidden="true" />
          WhatsApp Quote
        </a>
      </div>
    </>
  );
}
