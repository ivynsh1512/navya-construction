import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/services";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CtaBanner } from "@/components/common/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Construction Services in Uttarakhand | Navya Construction",
  description:
    "Explore 26+ specialized construction services by Navya Construction across Haridwar, Rishikesh, and Dehradun: resort, hotel, residential, commercial, civil work, and renovation.",
  path: "/services",
});

const CATEGORIES: ServiceItem["category"][] = [
  "Hospitality & Resort",
  "Residential",
  "Commercial",
  "Civil & Structural",
  "Renovation & Repair",
];

export default function ServicesIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
            Complete Service Directory
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E3A5F]">
            Construction Services in Haridwar, Rishikesh &amp; Dehradun
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#334155] leading-relaxed">
            From boutique resort wings and multi-story hotels to custom homes,
            commercial complexes, civil contracting, and building renovations.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 space-y-16">
          {CATEGORIES.map((category) => {
            const items = SERVICES.filter((s) => s.category === category);
            return (
              <div key={category}>
                <div className="border-b border-[#E5E0D3] pb-3 mb-8 flex items-baseline justify-between">
                  <h2 className="font-display text-3xl font-bold text-[#071D38]">
                    {category}
                  </h2>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#687586]">
                    {items.length} Services
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/${service.slug}`}
                      className="group flex flex-col overflow-hidden rounded-lg border border-[#E5E0D3] bg-white hover:border-[#D9A62E] hover:shadow-md transition-all"
                    >
                      <div className="relative h-44 w-full bg-[#FAF7F0]">
                        <Image
                          src={service.heroImage}
                          alt={service.heroImageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="font-display text-2xl font-bold text-[#071D38] mb-2">
                          {service.name}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#687586] flex-1 line-clamp-3">
                          {service.answerFirstText}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#071D38] group-hover:text-[#D9A62E]">
                          Explore {service.name}
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
