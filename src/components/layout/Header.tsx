"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { MAIN_NAV } from "@/data/navigation";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E0D3] bg-white/95 backdrop-blur-md">
      {/* Top utility bar */}
      <div className="hidden bg-[#071D38] text-white/90 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs lg:px-8">
          <p className="tracking-wide">
            Serving <span className="font-semibold text-[#F0C66B]">Haridwar</span>,{" "}
            <span className="font-semibold text-[#F0C66B]">Rishikesh</span> &amp;{" "}
            <span className="font-semibold text-[#F0C66B]">Dehradun</span> — Uttarakhand
          </p>
          <div className="flex items-center gap-6">
            <span>Representative: {BUSINESS.representative}</span>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#F0C66B] hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A62E] rounded"
          aria-label={`${BUSINESS.name} Home`}
        >
          <div className="relative h-11 w-14 overflow-hidden rounded border border-[#D9A62E]/40 bg-[#071D38] shrink-0">
            <Image
              src="/images/brand/navya-construction-logo.jpg"
              alt="Navya Construction logo"
              fill
              sizes="56px"
              className="object-cover"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-xl font-bold tracking-tight text-[#071D38]">
              Navya Construction
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#687586]">
              {BUSINESS.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {MAIN_NAV.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.children) {
              return (
                <div key={item.href} className="relative group">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? "text-[#071D38] bg-[#F8F5EC]"
                        : "text-[#182638] hover:text-[#071D38] hover:bg-[#F8F5EC]/70"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </Link>
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 w-80 z-50">
                    <div className="rounded-lg border border-[#E5E0D3] bg-white p-2 shadow-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-md px-3 py-2.5 hover:bg-[#F8F5EC] transition-colors"
                        >
                          <span className="block text-sm font-semibold text-[#071D38]">
                            {child.label}
                          </span>
                          {child.description && (
                            <span className="block text-xs text-[#687586] mt-0.5">
                              {child.description}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "text-[#071D38] bg-[#F8F5EC]"
                    : "text-[#182638] hover:text-[#071D38] hover:bg-[#F8F5EC]/70"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#071D38]/20 px-3.5 py-2 text-sm font-semibold text-[#071D38] hover:bg-[#F8F5EC] transition-colors"
          >
            <Phone className="h-4 w-4 text-[#D9A62E]" aria-hidden="true" />
            Call Now
          </a>
          <Link
            href="/contact-us#quote-form"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#071D38] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B2748] transition-colors shadow-sm"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4 text-[#F0C66B]" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-md p-2 text-[#071D38] hover:bg-[#F8F5EC] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A62E]"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E0D3] bg-white lg:hidden">
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl px-4 py-4 space-y-1">
            {MAIN_NAV.map((item) => {
              if (item.children) {
                return (
                  <div key={item.href}>
                    <button
                      type="button"
                      onClick={() => setServicesOpen(!servicesOpen)}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-base font-medium text-[#182638] hover:bg-[#F8F5EC]"
                      aria-expanded={servicesOpen}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {servicesOpen && (
                      <div className="ml-4 mt-1 space-y-1 border-l-2 border-[#D9A62E]/40 pl-3">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-md px-3 py-2 text-sm text-[#182638] hover:bg-[#F8F5EC]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-base font-medium text-[#182638] hover:bg-[#F8F5EC]"
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4 mt-3 border-t border-[#E5E0D3] flex flex-col gap-2.5">
              <Link
                href="/contact-us#quote-form"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-md bg-[#071D38] px-4 py-3 text-sm font-semibold text-white"
              >
                Request a Construction Quote
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center justify-center gap-2 rounded-md border border-[#071D38]/20 px-4 py-2.5 text-sm font-semibold text-[#071D38]"
              >
                <Phone className="h-4 w-4 text-[#D9A62E]" aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
