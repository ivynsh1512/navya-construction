import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CtaBanner } from "@/components/common/CtaBanner";

export const metadata = buildPageMetadata({
  title: "About Navya Construction | Construction Company in Uttarakhand",
  description:
    "Learn about Navya Construction, led by Nawab Ansari, providing resort, hotel, residential, commercial, civil construction, and renovation services in Haridwar, Rishikesh, and Dehradun.",
  path: "/about-us",
});

export default function AboutUsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      {/* Page Header */}
      <section className="bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
            {BUSINESS.tagline}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E3A5F] max-w-3xl">
            About Navya Construction
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#334155] leading-relaxed">
            A dedicated construction and civil contracting partner serving
            Haridwar, Rishikesh, and Dehradun across residential, commercial,
            resort, and hotel developments.
          </p>
        </div>
      </section>

      {/* Main Brand Story */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071D38]">
                Focused on Quality Civil Execution &amp; Hospitality Architecture
              </h2>
              <p className="text-base leading-relaxed text-[#182638]">
                Navya Construction operates under the direct representation of{" "}
                <strong>{BUSINESS.representative}</strong>, serving property
                owners and investors across Uttarakhand&apos;s key growth
                corridors—Haridwar, Rishikesh, and Dehradun.
              </p>
              <p className="text-base leading-relaxed text-[#687586]">
                Our core capabilities span resort and hotel construction,
                independent residential homes and villas, commercial buildings,
                all types of civil work, and structural renovation and repair.
                We place particular emphasis on hospitality and resort builds—where
                thoughtful layout, weather-resistant roofing, and outdoor
                courtyard civil work shape long-term guest appeal.
              </p>
              <ul className="space-y-3 pt-2">
                {[
                  "Direct site assessment before preparing project quotations",
                  "Clear communication with Nawab Ansari (+91 88648 49626)",
                  "Capability across new builds, grey structures, and renovations",
                  "Regional understanding of Haridwar, Rishikesh, and Dehradun terrain",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#182638]">
                    <CheckCircle2 className="h-5 w-5 text-[#D9A62E] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[#E5E0D3] shadow-md">
                <Image
                  src="/images/brand/navya-construction-banner.jpg"
                  alt="Navya Construction official service banner featuring Nawab Ansari and Uttarakhand service locations"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[#E5E0D3] shadow-md">
                <Image
                  src="/images/projects/resort-pool-courtyard-uttarakhand.jpg"
                  alt="Two-story resort wing and swimming pool courtyard showcase"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories Overview */}
      <section className="py-16 bg-[#F8F5EC] border-y border-[#E5E0D3]">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#071D38] mb-8">
            Our Advertised Construction Categories
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS.coreServices.map((service) => (
              <div
                key={service}
                className="rounded-lg border border-[#E5E0D3] bg-white p-5 font-semibold text-[#071D38]"
              >
                {service}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-md bg-[#D9A62E] px-5 py-3 text-sm font-semibold text-[#1E293B] hover:bg-[#F5D782]"
            >
              Explore All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-md border border-[#071D38]/25 bg-white px-5 py-3 text-sm font-semibold text-[#071D38]"
            >
              <Phone className="h-4 w-4 text-[#D9A62E]" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#071D38]/25 bg-white px-5 py-3 text-sm font-semibold text-[#071D38]"
            >
              <MessageCircle className="h-4 w-4 text-[#D9A62E]" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
