import { BUSINESS } from "@/data/business";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | Navya Construction",
  description:
    "How Navya Construction collects, uses, and protects enquiry, quote request, and client feedback information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ];

  return (
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-3xl px-4 lg:px-8 space-y-6">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="font-display text-4xl font-bold text-[#071D38]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#687586]">Last updated: December 2026</p>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#182638]">
          <p>
            {BUSINESS.name} respects your privacy. This policy explains how we
            handle information you provide when submitting a construction quote
            enquiry, contacting us via phone or WhatsApp, or submitting project
            feedback on our website.
          </p>
          <h2 className="font-display text-2xl font-bold text-[#071D38] pt-2">
            1. Information We Collect
          </h2>
          <p>
            When you use our quote or contact forms, we collect your name, phone
            number, optional email address, project type, project location, and
            project description. When you submit feedback on our review page, we
            collect your name, rating, project category, project location,
            feedback text, and publication consent choice.
          </p>
          <h2 className="font-display text-2xl font-bold text-[#071D38] pt-2">
            2. How We Use Your Information
          </h2>
          <p>
            Enquiry details are used solely to respond to your construction
            request, schedule site assessments, and prepare project quotations.
            Review submissions are reviewed for authenticity before any
            publication, and are never published automatically without verification
            and your consent.
          </p>
          <h2 className="font-display text-2xl font-bold text-[#071D38] pt-2">
            3. Data Sharing &amp; Retention
          </h2>
          <p>
            We do not sell or rent your contact details to third-party marketers.
            Information is retained only as long as reasonably necessary to
            manage project communications or comply with applicable obligations.
          </p>
          <h2 className="font-display text-2xl font-bold text-[#071D38] pt-2">
            4. Contact
          </h2>
          <p>
            For questions about your submitted information, please contact{" "}
            {BUSINESS.representative} at {BUSINESS.phoneDisplay}.
          </p>
        </div>
      </div>
    </section>
  );
}
