import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";

export function CtaBanner({
  heading = "Planning Your Next Construction Project?",
  description = "Speak with Nawab Ansari at Navya Construction to discuss residential, commercial, resort, hotel, or civil construction in Haridwar, Rishikesh, or Dehradun.",
  whatsappMessage,
}: {
  heading?: string;
  description?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="bg-[#071D38] text-white py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="rounded-xl border border-[#D9A62E]/35 bg-[#0B2748] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0C66B] mb-2">
              {BUSINESS.name} · {BUSINESS.tagline}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              {heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D9A62E] px-5 py-3.5 text-sm font-semibold text-[#071D38] hover:bg-[#F0C66B] transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#F0C66B]" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
            <Link
              href="/contact-us#quote-form"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#F0C66B]/40 px-5 py-3.5 text-sm font-semibold text-[#F0C66B] hover:bg-[#F0C66B]/10 transition-colors"
            >
              Request Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
