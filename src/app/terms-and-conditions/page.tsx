import { BUSINESS } from "@/data/business";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Terms & Conditions | Navya Construction",
  description:
    "Terms and conditions governing the use of the Navya Construction website, general informational content, and construction enquiry submissions.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms-and-conditions" },
  ];

  return (
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-3xl px-4 lg:px-8 space-y-6">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="font-display text-4xl font-bold text-[#071D38]">
          Terms &amp; Conditions
        </h1>
        <p className="text-xs text-[#687586]">Last updated: December 2026</p>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#182638]">
          <p>
            By accessing this website operated by {BUSINESS.name}, you agree to
            the terms outlined below.
          </p>
          <h2 className="font-display text-2xl font-bold text-[#071D38] pt-2">
            1. Informational Purpose
          </h2>
          <p>
            Articles, construction guides, and service descriptions on this
            website provide general planning information and do not constitute
            site-specific structural engineering advice, architectural design, or
            a binding construction contract.
          </p>
          <h2 className="font-display text-2xl font-bold text-[#071D38] pt-2">
            2. Quotations &amp; Project Agreements
          </h2>
          <p>
            Submitting a quote form initiates a consultation request. Final
            project pricing, timelines, material specifications, and scope of
            work are confirmed only in a written project quotation/agreement
            following site assessment.
          </p>
          <h2 className="font-display text-2xl font-bold text-[#071D38] pt-2">
            3. Showcase Imagery
          </h2>
          <p>
            Photographs on this website include supplied showcase imagery and
            architectural visuals used to illustrate building typologies and
            construction capabilities.
          </p>
          <h2 className="font-display text-2xl font-bold text-[#071D38] pt-2">
            4. Contact
          </h2>
          <p>
            For enquiries, contact {BUSINESS.representative} at{" "}
            {BUSINESS.phoneDisplay}.
          </p>
        </div>
      </div>
    </section>
  );
}
