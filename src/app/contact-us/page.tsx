import { Phone, MessageCircle, MapPin, User, Clock } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Contact Navya Construction | Request a Construction Quote",
  description:
    "Contact Nawab Ansari at Navya Construction (+91 88648 49626) for residential, commercial, resort, hotel, and civil construction quotes in Haridwar, Rishikesh, and Dehradun.",
  path: "/contact-us",
});

export default function ContactUsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
            Direct Project Enquiries
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E3A5F]">
            Contact Navya Construction
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#334155] leading-relaxed">
            Discuss your residential, commercial, resort, hotel, or civil
            construction project in Haridwar, Rishikesh, or Dehradun directly
            with {BUSINESS.representative}.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-[#E5E0D3] bg-[#F8F5EC] p-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D9A62E]">
                    Business Representative
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <User className="h-5 w-5 text-[#071D38]" aria-hidden="true" />
                    <span className="font-display text-2xl font-bold text-[#071D38]">
                      {BUSINESS.representative}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D9A62E]">
                    Phone &amp; WhatsApp
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <Phone className="h-5 w-5 text-[#071D38]" aria-hidden="true" />
                    <a
                      href={BUSINESS.phoneHref}
                      className="text-lg font-bold text-[#071D38] hover:text-[#D9A62E]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D9A62E]">
                    Primary Service Areas
                  </p>
                  <div className="mt-2 flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#071D38] shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-[#182638]">
                      Haridwar, Rishikesh, Dehradun, and confirmed surrounding
                      corridors in Uttarakhand, India.
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D9A62E]">
                    Site Visits
                  </p>
                  <div className="mt-2 flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#071D38] shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-[#687586]">
                      On-site plot assessments across Haridwar, Rishikesh, and
                      Dehradun are scheduled by appointment.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E0D3] flex flex-col gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#1E3A5F]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1E3A5F] hover:border-[#D9A62E]"
                  >
                    <Phone className="h-4 w-4 text-[#D9A62E]" />
                    Call {BUSINESS.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D9A62E] px-5 py-3 text-sm font-semibold text-[#071D38] hover:bg-[#F0C66B]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Quote Form Column */}
            <div className="lg:col-span-7" id="quote-form">
              <div className="rounded-xl border border-[#E5E0D3] bg-white p-7 sm:p-9 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9A62E]">
                  Construction Quote Request
                </p>
                <h2 className="font-display text-3xl font-bold text-[#071D38] mt-1 mb-2">
                  Tell Us About Your Project
                </h2>
                <p className="text-sm text-[#687586] mb-6">
                  Share your plot location, project category, and approximate
                  requirements. We will respond via your preferred contact method.
                </p>
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
