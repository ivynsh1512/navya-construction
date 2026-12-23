import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Phone,
  MessageCircle,
  Building2,
  Home as HomeIcon,
  Palmtree,
  Hotel,
  HardHat,
  Wrench,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Star,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { PROJECTS } from "@/data/projects";
import { REVIEW_CONFIG, VERIFIED_TESTIMONIALS } from "@/data/reviews";
import { FaqSection } from "@/components/common/FaqSection";
import { CtaBanner } from "@/components/common/CtaBanner";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFaqSchema } from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title:
    "Navya Construction | Resort, Hotel, Residential & Commercial Construction in Uttarakhand",
  description:
    "Navya Construction delivers professional resort, hotel, residential, commercial, civil construction, and renovation services across Haridwar, Rishikesh, and Dehradun, Uttarakhand.",
  path: "/",
});

const HOMEPAGE_SERVICES = [
  {
    title: "Resort Construction",
    href: "/resort-construction",
    icon: Palmtree,
    description:
      "Boutique resorts, multi-bay accommodation wings, cottages, swimming pool courtyards, and landscaped walkways.",
    image: "/images/services/hero-resort-uttarakhand.jpg",
  },
  {
    title: "Hotel Construction",
    href: "/hotel-construction",
    icon: Hotel,
    description:
      "Multi-story commercial hotels, pilgrim lodges, guest houses, and homestays engineered for steady occupancy.",
    image: "/images/projects/resort-evening-led-elevation.jpg",
  },
  {
    title: "Residential Construction",
    href: "/residential-construction",
    icon: HomeIcon,
    description:
      "Custom family homes, duplexes, villas, bungalows, and builder-floor residences built for lasting comfort.",
    image: "/images/services/residential-villa-construction.jpg",
  },
  {
    title: "Commercial Construction",
    href: "/commercial-construction",
    icon: Building2,
    description:
      "Retail showrooms, office buildings, clinics, and mixed-use commercial plazas with clean street elevations.",
    image: "/images/projects/resort-two-story-facade.jpg",
  },
  {
    title: "Civil Construction Work",
    href: "/civil-construction",
    icon: HardHat,
    description:
      "Foundations, RCC framing, steel roof trusses, retaining walls, boundary walls, masonry, and site paving.",
    image: "/images/projects/resort-steel-roof-truss-framing.jpg",
  },
  {
    title: "Renovation & Repair",
    href: "/building-renovation",
    icon: Wrench,
    description:
      "Structural repairs, waterproofing, facade modernization, and remodeling for homes, hotels, and resorts.",
    image: "/images/projects/resort-daytime-courtyard-view.jpg",
  },
];

const HOMEPAGE_FAQS = [
  {
    question: "Which areas in Uttarakhand does Navya Construction serve?",
    answer:
      "Navya Construction serves Haridwar, Rishikesh, Dehradun, and confirmed surrounding corridors in Uttarakhand, India.",
  },
  {
    question: "What types of construction projects do you undertake?",
    answer:
      "We execute residential construction (homes, villas, bungalows, apartments), commercial buildings, resort and hotel construction, guest houses, homestays, civil construction work, and building renovations.",
  },
  {
    question: "Do you specialize in resort and hospitality construction?",
    answer:
      "Yes. Alongside residential, commercial, and civil works, Navya Construction has a strong focus on resort, hotel, and hospitality construction—including guest room wings, pitched steel-truss roofs, swimming pool civil work, and landscaped courtyards.",
  },
  {
    question: "How can I request a construction quote or site visit?",
    answer:
      "You can call Nawab Ansari directly at +91 88648 49626, send your plot details on WhatsApp, or submit the quote request form on this website to schedule a site assessment.",
  },
  {
    question: "Do you offer both turnkey and civil structure contracts?",
    answer:
      "Yes. During the planning and quotation stage, we discuss whether a complete turnkey (material + labour) model or a civil structure/labour contract best suits your project.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(HOMEPAGE_FAQS)} />

      {/* Section 2: Hero */}
      <section className="relative bg-[#071D38] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/services/hero-resort-uttarakhand.jpg"
            alt="Luxury boutique resort architecture in Uttarakhand foothills"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071D38] via-[#071D38]/90 to-[#071D38]/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#D9A62E]/40 bg-[#0B2748]/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F0C66B] mb-6">
                Haridwar · Rishikesh · Dehradun
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Building Exceptional Spaces.{" "}
                <span className="text-[#F0C66B]">Creating Lasting Value.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/85">
                From residential and commercial developments to resort and
                hospitality construction, Navya Construction delivers
                professional construction solutions across Haridwar, Rishikesh,
                and Dehradun.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact-us#quote-form"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D9A62E] px-6 py-3.5 text-sm font-semibold text-[#071D38] hover:bg-[#F0C66B] transition-colors shadow-lg"
                >
                  Request a Construction Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  Explore Our Projects
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-white/15 pt-8 text-sm">
                <div>
                  <span className="block text-xs uppercase tracking-wider text-[#F0C66B]">
                    Core Focus
                  </span>
                  <span className="mt-1 block font-semibold text-white">
                    Resorts, Hotels &amp; Homes
                  </span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-[#F0C66B]">
                    Direct Contact
                  </span>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-1 block font-semibold text-white hover:text-[#F0C66B]"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block text-xs uppercase tracking-wider text-[#F0C66B]">
                    Representative
                  </span>
                  <span className="mt-1 block font-semibold text-white">
                    {BUSINESS.representative}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Quote Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#D9A62E]/35 bg-white p-6 sm:p-7 text-[#182638] shadow-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9A62E]">
                  Project Consultation
                </p>
                <h2 className="font-display text-2xl font-bold text-[#071D38] mt-1 mb-4">
                  Request a Site Assessment &amp; Quote
                </h2>
                <QuoteForm compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Business Introduction */}
      <section className="py-16 sm:py-20 bg-[#F8F5EC] border-b border-[#E5E0D3]">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A62E] mb-2">
                About Navya Construction
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071D38] leading-tight">
                Your Trusted Construction Partner in Uttarakhand
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#182638]">
                Navya Construction is a construction and civil works contractor
                serving property owners, hospitality promoters, and families
                across Haridwar, Rishikesh, and Dehradun. Under the leadership of{" "}
                <strong>{BUSINESS.representative}</strong>, we execute
                residential construction, commercial buildings, resort and hotel
                developments, civil works, and structural renovations.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#687586]">
                Whether you are planning a multi-bay boutique resort with a
                courtyard pool in Rishikesh, a pilgrim-friendly hotel in
                Haridwar, or a custom family villa in Dehradun, we focus on
                disciplined site execution, clear communication, and durable
                building practices.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 rounded-md bg-[#071D38] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B2748] transition-colors"
                >
                  Learn More About Us
                  <ArrowRight className="h-4 w-4 text-[#F0C66B]" />
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#071D38]/25 bg-white px-5 py-3 text-sm font-semibold text-[#071D38] hover:bg-[#F8F5EC] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#D9A62E]" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E5E0D3] shadow-sm">
                  <Image
                    src="/images/projects/resort-pool-courtyard-uttarakhand.jpg"
                    alt="Two-story resort wing and swimming pool courtyard in Uttarakhand"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#E5E0D3] shadow-sm mt-6">
                  <Image
                    src="/images/projects/resort-steel-roof-truss-framing.jpg"
                    alt="Hospitality building steel roof truss framing and balcony railings"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Services */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A62E] mb-2">
                Our Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071D38]">
                Comprehensive Construction Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071D38] hover:text-[#D9A62E] transition-colors"
            >
              Explore All 26+ Specialized Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {HOMEPAGE_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#E5E0D3] bg-white hover:border-[#D9A62E] hover:shadow-lg transition-all"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-[#071D38]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon className="h-5 w-5 text-[#D9A62E]" aria-hidden="true" />
                      <h3 className="font-display text-2xl font-bold text-[#071D38]">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#687586] flex-1">
                      {service.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#071D38] group-hover:text-[#D9A62E]">
                      View Service Details
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Why Choose Navya Construction */}
      <section className="py-16 sm:py-20 bg-[#071D38] text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0C66B] mb-2">
              Why Navya Construction
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Focused Execution Across Residential, Commercial &amp; Hospitality Builds
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Hospitality & Resort Focus",
                desc: "Practical experience with multi-bay guest wings, pitched steel-truss roofs, swimming pools, and landscaped courtyards.",
              },
              {
                title: "Uttarakhand Regional Coverage",
                desc: "Dedicated service across Haridwar, Rishikesh, and Dehradun—adapting to alluvial plains, river valleys, and foothill plots.",
              },
              {
                title: "All-in-One Civil Capability",
                desc: "From foundations, RCC structures, and masonry to electrical, plumbing, waterproofing, and renovation.",
              },
              {
                title: "Direct Leadership Communication",
                desc: "Work directly with Nawab Ansari (+91 88648 49626) from initial site inspection through project handover.",
              },
              {
                title: "Structured Project Planning",
                desc: "Clear stage-wise scope of work, on-site assessments before quoting, and milestone-based coordination.",
              },
              {
                title: "Flexible Execution Models",
                desc: "Discuss turnkey material-plus-labour contracts or civil structure packages tailored to your project.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-white/15 bg-[#0B2748] p-6"
              >
                <CheckCircle2 className="h-6 w-6 text-[#F0C66B] mb-3" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/75">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Featured Projects */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A62E] mb-2">
                Portfolio Showcase
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071D38]">
                Featured Construction &amp; Resort Showcases
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071D38] hover:text-[#D9A62E]"
            >
              View Full Portfolio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col overflow-hidden rounded-lg border border-[#E5E0D3] bg-white hover:shadow-md transition-shadow"
              >
                <div className="relative h-56 w-full bg-[#071D38]">
                  <Image
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded bg-[#071D38]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F0C66B]">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-[#687586] mb-1">
                    {project.location} · {project.status}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#071D38] mb-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-[#D9A62E] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#687586] flex-1">
                    {project.shortDescription}
                  </p>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#071D38] hover:text-[#D9A62E]"
                  >
                    Inspect Showcase Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Locations Served */}
      <section className="py-16 sm:py-20 bg-[#F8F5EC] border-y border-[#E5E0D3]">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A62E] mb-2">
              Service Coverage
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071D38]">
              Serving Haridwar, Rishikesh &amp; Dehradun
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#687586]">
              Explore dedicated construction services tailored to each city&apos;s
              terrain, architecture, and local development needs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {BUSINESS.primaryLocations.map((loc) => (
              <div
                key={loc.slug}
                className="rounded-lg border border-[#E5E0D3] bg-white p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#D9A62E] mb-3">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {loc.state}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#071D38] mb-2">
                    {loc.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#687586]">
                    {loc.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5E0D3] flex flex-wrap gap-3 text-xs font-semibold">
                  <Link
                    href={`/construction-company-in-${loc.slug}`}
                    className="text-[#071D38] hover:text-[#D9A62E]"
                  >
                    Construction Company →
                  </Link>
                  <Link
                    href={`/resort-construction-in-${loc.slug}`}
                    className="text-[#071D38] hover:text-[#D9A62E]"
                  >
                    Resort Construction →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/locations"
              className="inline-flex items-center gap-2 rounded-md border border-[#071D38]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#071D38] hover:bg-[#071D38] hover:text-white transition-colors"
            >
              Browse All 120 Location &amp; Service Pages
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 8: Construction Process */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A62E] mb-2">
              Proposed Service Workflow
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071D38]">
              From Initial Consultation to Project Handover
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BUSINESS.processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-[#E5E0D3] bg-[#F8F5EC]/50 p-6"
              >
                <span className="inline-block font-display text-3xl font-bold text-[#D9A62E] mb-2">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-bold text-[#071D38] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#687586]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Testimonials & Client Feedback */}
      <section className="py-16 bg-white border-t border-[#E5E0D3]">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="rounded-xl border border-[#E5E0D3] bg-[#F8F5EC] p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-[#D9A62E] mb-2">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                  Client Reputation &amp; Feedback
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold text-[#071D38]">
                {REVIEW_CONFIG.hasVerifiedAggregateStats
                  ? `${REVIEW_CONFIG.verifiedRatingDisplay} (${REVIEW_CONFIG.verifiedCountDisplay})`
                  : "Verified Client Feedback & Review Platform"}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#687586]">
                {VERIFIED_TESTIMONIALS.length > 0
                  ? "Read verified feedback from residential, commercial, and hospitality clients across Uttarakhand."
                  : "We publish only genuine, client-confirmed testimonials. Visit our review page to read feedback policies or submit feedback on a completed project."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/review"
                className="inline-flex items-center gap-2 rounded-md bg-[#071D38] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B2748]"
              >
                <Star className="h-4 w-4 text-[#F0C66B]" />
                Visit Review Page
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-md border border-[#071D38]/25 bg-white px-5 py-3 text-sm font-semibold text-[#071D38] hover:bg-white/80"
              >
                <Phone className="h-4 w-4 text-[#D9A62E]" />
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Frequently Asked Questions */}
      <FaqSection
        title="Construction Questions Answered"
        subtitle="Clear, practical answers about working with Navya Construction in Haridwar, Rishikesh, and Dehradun."
        faqs={HOMEPAGE_FAQS}
      />

      {/* Section 11: Strong CTA */}
      <CtaBanner />
    </>
  );
}
