import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, MapPin, User } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { FOOTER_SERVICES, FOOTER_LOCATIONS, FOOTER_LEGAL } from "@/data/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071D38] text-white border-t border-[#D9A62E]/30 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <div className="relative h-12 w-16 overflow-hidden rounded border border-[#D9A62E]/50 bg-[#0B2748]">
                <Image
                  src="/images/brand/navya-construction-logo.jpg"
                  alt="Navya Construction logo"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="block font-display text-2xl font-bold text-white">
                  Navya Construction
                </span>
                <span className="block text-xs tracking-widest uppercase text-[#F0C66B]">
                  {BUSINESS.tagline}
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/75 mb-5">
              Construction and civil works contractor serving Haridwar, Rishikesh,
              and Dehradun in Uttarakhand — delivering resort, hotel, residential,
              commercial, and renovation projects.
            </p>
            <div className="space-y-2.5 text-sm text-white/85">
              <div className="flex items-center gap-2.5">
                <User className="h-4 w-4 text-[#D9A62E] shrink-0" aria-hidden="true" />
                <span>Contact: {BUSINESS.representative}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#D9A62E] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS.phoneHref}
                  className="hover:text-[#F0C66B] transition-colors font-medium"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#D9A62E] shrink-0" aria-hidden="true" />
                <span>Haridwar · Rishikesh · Dehradun, Uttarakhand</span>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F0C66B] mb-4">
              Construction Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="font-medium text-[#F0C66B] hover:text-white transition-colors"
                >
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Locations Column */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F0C66B] mb-4">
              Service Locations
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {FOOTER_LOCATIONS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/locations"
                  className="font-medium text-[#F0C66B] hover:text-white transition-colors"
                >
                  All Location Pages →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Direct Enquiry */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F0C66B] mb-4">
              Company &amp; Resources
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75 mb-6">
              <li>
                <Link href="/about-us" className="hover:text-white transition-colors">
                  About Navya Construction
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Project Portfolio
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Construction Resource Centre
                </Link>
              </li>
              <li>
                <Link href="/review" className="hover:text-white transition-colors">
                  Client Feedback &amp; Reviews
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-white transition-colors">
                  Contact &amp; Quote Request
                </Link>
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#D9A62E] px-4 py-2.5 text-sm font-semibold text-[#071D38] hover:bg-[#F0C66B] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/65 md:flex-row">
          <p>
            © {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {FOOTER_LEGAL.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
