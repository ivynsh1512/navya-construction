import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";

export function CtaBanner({
  heading = "Planning Your Next Construction Project?",
  description = "Speak directly with Nawab Ansari at Navya Construction to discuss residential, commercial, resort, hotel, or civil construction in Haridwar, Rishikesh, or Dehradun.",
  whatsappMessage,
}: {
  heading?: string;
  description?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="bg-white py-16 border-t border-[#E7DFCE]">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="rounded-2xl border border-[#D9A62E]/45 bg-gradient-to-br from-[#FFFDF7] via-[#FAF7F0] to-[#F5E8C7]/60 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 shadow-sm">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
              {BUSINESS.name} · {BUSINESS.tagline}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3A5F] leading-tight">
              {heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D9A62E] px-5 py-3.5 text-sm font-semibold text-[#1E293B] hover:bg-[#F5D782] transition-colors shadow-sm"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#1E3A5F]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[#1E3A5F] hover:border-[#D9A62E] transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#D9A62E]" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
            <Link
              href="/contact-us#quote-form"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D9A62E]/50 bg-[#FFFDF7] px-5 py-3.5 text-sm font-semibold text-[#1E3A5F] hover:bg-[#FAF7F0] transition-colors"
            >
              Request Quote
              <ArrowRight className="h-4 w-4 text-[#C58E17]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
