import Link from "next/link";
import { Phone, MessageCircle, MapPin, User } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { FOOTER_SERVICES, FOOTER_LOCATIONS, FOOTER_LEGAL } from "@/data/navigation";
import { NavyaLogo } from "@/components/common/NavyaLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF7F0] text-[#1E293B] border-t border-[#E7DFCE] pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <NavyaLogo />
            </Link>
            <p className="text-sm leading-relaxed text-[#5B6778] mb-5">
              Construction and civil works contractor serving Haridwar, Rishikesh,
              and Dehradun in Uttarakhand — delivering resort, hotel, residential,
              commercial, and renovation projects.
            </p>
            <div className="space-y-2.5 text-sm text-[#334155]">
              <div className="flex items-center gap-2.5">
                <User className="h-4 w-4 text-[#D9A62E] shrink-0" aria-hidden="true" />
                <span>Contact: {BUSINESS.representative}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#D9A62E] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS.phoneHref}
                  className="hover:text-[#C58E17] transition-colors font-semibold text-[#1E3A5F]"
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
            <h3 className="font-display text-lg font-bold text-[#1E3A5F] mb-4">
              Construction Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5B6778]">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#1E3A5F] hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="font-semibold text-[#C58E17] hover:text-[#1E3A5F] transition-colors"
                >
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Locations Column */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#1E3A5F] mb-4">
              Service Locations
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5B6778]">
              {FOOTER_LOCATIONS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#1E3A5F] hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/locations"
                  className="font-semibold text-[#C58E17] hover:text-[#1E3A5F] transition-colors"
                >
                  All Location Pages →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Direct Enquiry */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#1E3A5F] mb-4">
              Company &amp; Resources
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5B6778] mb-6">
              <li>
                <Link href="/about-us" className="hover:text-[#1E3A5F] transition-colors">
                  About Navya Construction
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#1E3A5F] transition-colors">
                  Project Portfolio
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#1E3A5F] transition-colors">
                  Construction Resource Centre
                </Link>
              </li>
              <li>
                <Link href="/review" className="hover:text-[#1E3A5F] transition-colors">
                  Client Feedback &amp; Reviews
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[#1E3A5F] transition-colors">
                  Contact &amp; Quote Request
                </Link>
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#D9A62E] px-4 py-2.5 text-sm font-semibold text-[#1E293B] hover:bg-[#F5D782] transition-colors shadow-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E7DFCE] pt-8 text-xs text-[#5B6778] md:flex-row">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>
              © {currentYear} {BUSINESS.name}. All rights reserved.
            </p>
            <span className="hidden sm:inline text-[#CBD5E1]">|</span>
            <p>
              Designed and Developed by{" "}
              <a
                href="https://hotelflexi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1E3A5F] hover:text-[#C58E17] underline underline-offset-4 transition-colors"
              >
                HotelFlexi
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {FOOTER_LEGAL.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#1E3A5F] transition-colors"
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
