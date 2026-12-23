import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { SERVICES, getServiceBySlug, ServiceItem } from "@/data/services";
import {
  LOCATION_PAGES,
  getLocationPageBySlug,
  LocationLandingPage,
} from "@/data/locations";
import {
  SEO_GUIDE_PAGES,
  getSeoGuideBySlug,
  SeoGuidePage,
} from "@/data/seoGuides";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/common/FaqSection";
import { CtaBanner } from "@/components/common/CtaBanner";
import { QuoteForm } from "@/components/forms/QuoteForm";
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
  buildArticleSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
} from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  const serviceParams = SERVICES.map((s) => ({ slug: s.slug }));
  const locationParams = LOCATION_PAGES.map((l) => ({ slug: l.slug }));
  const guideParams = SEO_GUIDE_PAGES.map((g) => ({ slug: g.slug }));
  return [...serviceParams, ...locationParams, ...guideParams];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const service = getServiceBySlug(slug);
  if (service) {
    return buildPageMetadata({
      title: service.seoTitle,
      description: service.metaDescription,
      path: `/${service.slug}`,
      image: service.heroImage,
    });
  }

  const loc = getLocationPageBySlug(slug);
  if (loc) {
    return buildPageMetadata({
      title: loc.seoTitle,
      description: loc.metaDescription,
      path: `/${loc.slug}`,
      image: loc.service.heroImage,
    });
  }

  const guide = getSeoGuideBySlug(slug);
  if (guide) {
    return buildPageMetadata({
      title: guide.seoTitle,
      description: guide.metaDescription,
      path: `/${guide.slug}`,
    });
  }

  return {};
}

function ServicePageView({ service }: { service: ServiceItem }) {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.name, path: `/${service.slug}` },
  ];

  const relatedServices = service.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is ServiceItem => Boolean(s));

  const relatedLocations = service.featuredLocationSlugs
    .map((l) => getLocationPageBySlug(l))
    .filter((l): l is LocationLandingPage => Boolean(l));

  const waMessage = `Hello Navya Construction, I am interested in your ${service.name} services in Uttarakhand. Please share more information.`;

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(breadcrumbs),
          buildServiceSchema({
            name: service.name,
            description: service.metaDescription,
            path: `/${service.slug}`,
          }),
          buildFaqSchema(service.faqs),
        ]}
      />

      {/* Hero */}
      <section className="relative bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={service.heroImage}
            alt={service.heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF8] via-[#FFFDF8]/92 to-[#FAF7F0]/75" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
            {service.category}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E3A5F] max-w-4xl">
            {service.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#334155] leading-relaxed">
            {service.intro}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-md bg-[#D9A62E] px-5 py-3 text-sm font-semibold text-[#1E293B] hover:bg-[#F5D782] shadow-sm"
            >
              <Phone className="h-4 w-4" />
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#1E3A5F]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1E3A5F] hover:border-[#D9A62E]"
            >
              <MessageCircle className="h-4 w-4 text-[#D9A62E]" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* AEO Answer-First Block */}
      <section className="py-10 bg-[#F8F5EC] border-b border-[#E5E0D3]">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="rounded-xl border border-[#D9A62E]/40 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071D38] mb-2">
              {service.answerFirstQuestion}
            </h2>
            <p className="text-base leading-relaxed text-[#182638]">
              {service.answerFirstText}
            </p>
          </div>
        </div>
      </section>

      {/* Scope, Considerations, Benefits & Quote Form */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#071D38] mb-4">
                  Scope of Work
                </h2>
                <ul className="space-y-3">
                  {service.scopeOfWork.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#182638]">
                      <CheckCircle2 className="h-5 w-5 text-[#D9A62E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-3xl font-bold text-[#071D38] mb-4">
                  Key Construction Considerations
                </h2>
                <div className="space-y-3">
                  {service.considerations.map((note) => (
                    <div
                      key={note}
                      className="rounded-lg border border-[#E5E0D3] bg-[#F8F5EC]/60 p-4 text-sm leading-relaxed text-[#182638]"
                    >
                      {note}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-3xl font-bold text-[#071D38] mb-4">
                  Service Benefits with Navya Construction
                </h2>
                <ul className="space-y-3">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm sm:text-base text-[#182638]">
                      <CheckCircle2 className="h-5 w-5 text-[#071D38] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Internal Links: Locations & Related Services */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 pt-4 border-t border-[#E5E0D3]">
                {relatedLocations.length > 0 && (
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#071D38] mb-3">
                      Available Locations
                    </h3>
                    <div className="space-y-2">
                      {relatedLocations.map((loc) => (
                        <Link
                          key={loc.slug}
                          href={`/${loc.slug}`}
                          className="flex items-center justify-between rounded-md border border-[#E5E0D3] px-3.5 py-2.5 text-xs font-semibold text-[#071D38] hover:border-[#D9A62E]"
                        >
                          <span>{loc.h1}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#D9A62E]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {relatedServices.length > 0 && (
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#071D38] mb-3">
                      Related Services
                    </h3>
                    <div className="space-y-2">
                      {relatedServices.map((rel) => (
                        <Link
                          key={rel.slug}
                          href={`/${rel.slug}`}
                          className="flex items-center justify-between rounded-md border border-[#E5E0D3] px-3.5 py-2.5 text-xs font-semibold text-[#071D38] hover:border-[#D9A62E]"
                        >
                          <span>{rel.name}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#D9A62E]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-xl border border-[#E5E0D3] bg-[#F8F5EC] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9A62E]">
                  Request an Estimate
                </p>
                <h2 className="font-display text-2xl font-bold text-[#071D38] mt-1 mb-4">
                  Enquire for {service.name}
                </h2>
                <QuoteForm defaultProjectType={service.name} compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        title={`${service.name} FAQs`}
        faqs={service.faqs}
      />

      <CtaBanner whatsappMessage={waMessage} />
    </>
  );
}

function LocationPageView({ loc }: { loc: LocationLandingPage }) {
  const { area, service } = loc;
  const faqs = service.faqTemplate(area);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: loc.h1, path: `/${loc.slug}` },
  ];

  const siblingServicesInArea = LOCATION_PAGES.filter(
    (p) => p.area.slug === area.slug && p.slug !== loc.slug
  ).slice(0, 6);

  const sameServiceOtherAreas = LOCATION_PAGES.filter(
    (p) => p.service.serviceSlug === service.serviceSlug && p.slug !== loc.slug
  ).slice(0, 6);

  const waMessage = `Hello Navya Construction, I am interested in your ${service.serviceNoun.toLowerCase()} services in ${area.name}. Please share more information.`;

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(breadcrumbs),
          buildLocalBusinessSchema([area.name, area.parentCity]),
          buildServiceSchema({
            name: `${service.serviceNoun} in ${area.name}`,
            description: loc.metaDescription,
            path: `/${loc.slug}`,
            areaServed: [area.name, area.parentCity],
          }),
          buildFaqSchema(faqs),
        ]}
      />

      {/* Hero */}
      <section className="relative bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={service.heroImage}
            alt={`${service.serviceNoun} in ${area.name}`}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF8] via-[#FFFDF8]/92 to-[#FAF7F0]/75" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
            <MapPin className="h-3.5 w-3.5" />
            {area.regionLabel}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E3A5F] max-w-4xl">
            {loc.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#334155] leading-relaxed">
            {loc.introParagraph}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-md bg-[#D9A62E] px-5 py-3 text-sm font-semibold text-[#1E293B] hover:bg-[#F5D782] shadow-sm"
            >
              <Phone className="h-4 w-4" />
              Call {BUSINESS.phoneDisplay}
            </a>
            <a
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#1E3A5F]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1E3A5F] hover:border-[#D9A62E]"
            >
              <MessageCircle className="h-4 w-4 text-[#D9A62E]" />
              WhatsApp for {area.name}
            </a>
          </div>
        </div>
      </section>

      {/* AEO Answer-First */}
      <section className="py-10 bg-[#F8F5EC] border-b border-[#E5E0D3]">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="rounded-xl border border-[#D9A62E]/40 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071D38] mb-2">
              {loc.answerFirstQuestion}
            </h2>
            <p className="text-base leading-relaxed text-[#182638]">
              {loc.answerFirstText}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#071D38] mb-3">
                  Local Construction Context in {area.name}
                </h2>
                <p className="text-base leading-relaxed text-[#182638]">
                  {loc.localContextParagraph}
                </p>
              </div>

              <div>
                <h2 className="font-display text-3xl font-bold text-[#071D38] mb-4">
                  Services Covered in {area.name}
                </h2>
                <ul className="space-y-3">
                  {service.scopeSummary.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#182638]">
                      <CheckCircle2 className="h-5 w-5 text-[#D9A62E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-3xl font-bold text-[#071D38] mb-4">
                  Site &amp; Engineering Considerations for {area.name}
                </h2>
                <div className="space-y-3">
                  {area.constructionConsiderations.map((note) => (
                    <div
                      key={note}
                      className="rounded-lg border border-[#E5E0D3] bg-[#F8F5EC]/60 p-4 text-sm leading-relaxed text-[#182638]"
                    >
                      {note}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 pt-4 border-t border-[#E5E0D3]">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#071D38] mb-3">
                    More Services in {area.name}
                  </h3>
                  <div className="space-y-2">
                    {siblingServicesInArea.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/${p.slug}`}
                        className="flex items-center justify-between rounded-md border border-[#E5E0D3] px-3.5 py-2 text-xs font-semibold text-[#071D38] hover:border-[#D9A62E]"
                      >
                        <span>{p.h1}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#D9A62E]" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-[#071D38] mb-3">
                    {service.serviceNoun} Nearby
                  </h3>
                  <div className="space-y-2">
                    {sameServiceOtherAreas.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/${p.slug}`}
                        className="flex items-center justify-between rounded-md border border-[#E5E0D3] px-3.5 py-2 text-xs font-semibold text-[#071D38] hover:border-[#D9A62E]"
                      >
                        <span>{p.h1}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#D9A62E]" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-xl border border-[#E5E0D3] bg-[#F8F5EC] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9A62E]">
                  Site Visit &amp; Quote
                </p>
                <h2 className="font-display text-2xl font-bold text-[#071D38] mt-1 mb-4">
                  Plan Your Project in {area.name}
                </h2>
                <QuoteForm
                  defaultProjectType={
                    service.serviceNoun === "Construction Company"
                      ? "Residential Construction"
                      : service.serviceNoun
                  }
                  defaultLocation={area.parentCity}
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        title={`${service.serviceNoun} in ${area.name} — FAQs`}
        faqs={faqs}
      />

      <CtaBanner whatsappMessage={waMessage} />
    </>
  );
}

function SeoGuidePageView({ guide }: { guide: SeoGuidePage }) {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    {
      name: guide.kind === "hotelflexi-guide" ? "Hospitality Guides" : "Services",
      path: guide.kind === "hotelflexi-guide" ? "/blog" : "/services",
    },
    { name: guide.h1, path: `/${guide.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(breadcrumbs),
          buildArticleSchema({
            title: guide.h1,
            description: guide.metaDescription,
            path: `/${guide.slug}`,
            datePublished: "2026-12-20",
            dateModified: "2026-12-23",
            image: "/images/services/hero-resort-uttarakhand.jpg",
            category: guide.badge,
          }),
          buildFaqSchema(guide.faqs),
        ]}
      />

      <section className="bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
            {guide.badge}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E3A5F] max-w-4xl">
            {guide.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#334155] leading-relaxed">
            {guide.intro}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {guide.externalLink ? (
              <a
                href={guide.externalLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#D9A62E] px-5 py-3 text-sm font-semibold text-[#1E293B] hover:bg-[#F5D782] shadow-sm"
              >
                {guide.externalLink.label}
                <ArrowRight className="h-4 w-4" />
              </a>
            ) : (
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-md bg-[#D9A62E] px-5 py-3 text-sm font-semibold text-[#1E293B] hover:bg-[#F5D782] shadow-sm"
              >
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phoneDisplay}
              </a>
            )}
            <a
              href={buildWhatsAppUrl(
                `Hello Navya Construction, I am reading "${guide.h1}" and would like to discuss a project.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#1E3A5F]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1E3A5F] hover:border-[#D9A62E]"
            >
              <MessageCircle className="h-4 w-4 text-[#D9A62E]" />
              WhatsApp Navya Construction
            </a>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#FAF7F0] border-b border-[#E7DFCE]">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="rounded-xl border border-[#D9A62E]/40 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A5F] mb-2">
              {guide.answerFirstQuestion}
            </h2>
            <p className="text-base leading-relaxed text-[#334155]">
              {guide.answerFirstText}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#1E3A5F] mb-4">
                  Key Highlights
                </h2>
                <ul className="space-y-3">
                  {guide.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#1E293B]"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[#D9A62E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {guide.sections.map((sec) => (
                <div key={sec.heading} className="space-y-3">
                  <h2 className="font-display text-3xl font-bold text-[#1E3A5F]">
                    {sec.heading}
                  </h2>
                  <p className="text-base leading-relaxed text-[#334155]">
                    {sec.body}
                  </p>
                  {sec.bullets && (
                    <ul className="space-y-2.5 pt-2">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-[#1E293B]"
                        >
                          <CheckCircle2 className="h-5 w-5 text-[#C58E17] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {guide.externalLink && (
                <div className="rounded-xl border border-[#D9A62E]/50 bg-[#FAF7F0] p-6">
                  <h3 className="font-display text-2xl font-bold text-[#1E3A5F] mb-2">
                    Recommended Hospitality Platform: HotelFlexi
                  </h3>
                  <p className="text-sm text-[#334155] mb-4">
                    {guide.externalLink.description}
                  </p>
                  <a
                    href={guide.externalLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#D9A62E] px-5 py-2.5 text-sm font-semibold text-[#1E293B] hover:bg-[#F5D782]"
                  >
                    {guide.externalLink.label}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              )}

              <div className="pt-4 border-t border-[#E7DFCE]">
                <h3 className="font-display text-xl font-bold text-[#1E3A5F] mb-3">
                  Related Resources
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {guide.relatedLinks.map((rel) => (
                    <Link
                      key={rel.href}
                      href={rel.href}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E7DFCE] bg-[#FAF7F0] px-3.5 py-2 text-xs font-semibold text-[#1E3A5F] hover:border-[#D9A62E]"
                    >
                      {rel.label}
                      <ArrowRight className="h-3.5 w-3.5 text-[#D9A62E]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-xl border border-[#E7DFCE] bg-[#FAF7F0] p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C58E17]">
                  Planning a Construction Project?
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1E3A5F] mt-1 mb-4">
                  Request a Quote from Navya Construction
                </h2>
                <QuoteForm compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection title="Frequently Asked Questions" faqs={guide.faqs} />
      <CtaBanner />
    </>
  );
}

export default async function DynamicLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const service = getServiceBySlug(slug);
  if (service) {
    return <ServicePageView service={service} />;
  }

  const loc = getLocationPageBySlug(slug);
  if (loc) {
    return <LocationPageView loc={loc} />;
  }

  const guide = getSeoGuideBySlug(slug);
  if (guide) {
    return <SeoGuidePageView guide={guide} />;
  }

  notFound();
}
