import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { LOCATION_AREAS, LOCATION_PAGES } from "@/data/locations";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CtaBanner } from "@/components/common/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Construction Service Locations in Uttarakhand | Navya Construction",
  description:
    "Browse 120+ local construction service pages across Haridwar, Rishikesh, Dehradun, Tapovan, Rajpur Road, Shivalik Nagar, Raiwala, and nearby Uttarakhand corridors.",
  path: "/locations",
});

const CITIES: ("Haridwar" | "Rishikesh" | "Dehradun")[] = [
  "Haridwar",
  "Rishikesh",
  "Dehradun",
];

export default function LocationsIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
            Uttarakhand Regional Coverage
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E3A5F]">
            Service Locations Across Haridwar, Rishikesh &amp; Dehradun
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#334155] leading-relaxed">
            Explore {LOCATION_PAGES.length} location-specific construction guides
            and service pages covering {LOCATION_AREAS.length} key cities and
            development corridors in Uttarakhand.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 space-y-16">
          {CITIES.map((city) => {
            const areas = LOCATION_AREAS.filter((a) => a.parentCity === city);
            return (
              <div key={city}>
                <div className="flex items-center gap-3 border-b border-[#E5E0D3] pb-3 mb-8">
                  <MapPin className="h-6 w-6 text-[#D9A62E]" />
                  <h2 className="font-display text-3xl font-bold text-[#071D38]">
                    {city} &amp; Surrounding Corridors
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {areas.map((area) => {
                    const pages = LOCATION_PAGES.filter(
                      (p) => p.area.slug === area.slug
                    );
                    return (
                      <div
                        key={area.slug}
                        className="rounded-xl border border-[#E5E0D3] bg-[#F8F5EC]/50 p-6"
                      >
                        <h3 className="font-display text-2xl font-bold text-[#071D38]">
                          {area.name}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#D9A62E]">
                          {area.regionLabel}
                        </p>
                        <p className="mt-3 text-sm text-[#687586] leading-relaxed">
                          {area.terrainProfile}
                        </p>
                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {pages.map((p) => (
                            <Link
                              key={p.slug}
                              href={`/${p.slug}`}
                              className="inline-flex items-center justify-between rounded-md border border-[#E5E0D3] bg-white px-3 py-2 text-xs font-semibold text-[#071D38] hover:border-[#D9A62E] hover:text-[#0B2748] transition-colors"
                            >
                              <span className="truncate">{p.service.serviceNoun}</span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#D9A62E]" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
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
