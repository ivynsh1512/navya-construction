import Link from "next/link";
import { Star, ShieldCheck, MessageCircle, ExternalLink, Info } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { REVIEW_CONFIG, VERIFIED_TESTIMONIALS } from "@/data/reviews";
import { ReviewForm } from "@/components/forms/ReviewForm";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Client Reviews & Feedback | Navya Construction",
  description:
    "Read verified client feedback policies, understand how Navya Construction verifies project reviews, and submit feedback for completed work in Uttarakhand.",
  path: "/review",
});

export default function ReviewPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Reviews & Feedback", path: "/review" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-[#071D38] text-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0C66B] mb-2">
                Client Reputation &amp; Transparency
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
                Customer Feedback &amp; Reviews
              </h1>
              <p className="mt-4 max-w-2xl text-base text-white/80 leading-relaxed">
                Navya Construction values honest client feedback across our
                residential, commercial, resort, hotel, and civil construction
                projects in Haridwar, Rishikesh, and Dehradun.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#D9A62E]/40 bg-[#0B2748] p-7 text-center">
                <div className="flex items-center justify-center gap-1.5 mb-3" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="h-7 w-7 fill-[#D9A62E] text-[#D9A62E]"
                    />
                  ))}
                </div>
                <p className="font-display text-3xl sm:text-4xl font-bold text-white">
                  {REVIEW_CONFIG.verifiedRatingDisplay}
                </p>
                <p className="mt-1.5 text-sm text-[#F0C66B]">
                  {REVIEW_CONFIG.verifiedCountDisplay}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Navya Construction, I would like to share feedback or enquire about a project."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#D9A62E] px-4 py-2.5 text-xs font-semibold text-[#071D38] hover:bg-[#F0C66B]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                  {REVIEW_CONFIG.googleReviewUrl ? (
                    <a
                      href={REVIEW_CONFIG.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
                    >
                      Google Review Profile
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      href="#submit-feedback"
                      className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
                    >
                      Leave Feedback
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Distinction / Verification Policy */}
      <section className="py-12 bg-[#F8F5EC] border-b border-[#E5E0D3]">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-[#E5E0D3] bg-white p-5">
              <div className="flex items-center gap-2 text-[#071D38] font-semibold text-sm mb-1.5">
                <ShieldCheck className="h-4 w-4 text-[#D9A62E]" />
                Independently Verified Reviews
              </div>
              <p className="text-xs leading-relaxed text-[#687586]">
                Published only after confirming the reviewer is a genuine
                project client with permission to display their feedback.
              </p>
            </div>
            <div className="rounded-lg border border-[#E5E0D3] bg-white p-5">
              <div className="flex items-center gap-2 text-[#071D38] font-semibold text-sm mb-1.5">
                <Info className="h-4 w-4 text-[#D9A62E]" />
                Customer-Submitted Feedback
              </div>
              <p className="text-xs leading-relaxed text-[#687586]">
                New form submissions enter moderation and are never
                automatically published as verified testimonials.
              </p>
            </div>
            <div className="rounded-lg border border-[#E5E0D3] bg-white p-5">
              <div className="flex items-center gap-2 text-[#071D38] font-semibold text-sm mb-1.5">
                <ExternalLink className="h-4 w-4 text-[#D9A62E]" />
                Third-Party Platform Ratings
              </div>
              <p className="text-xs leading-relaxed text-[#687586]">
                External ratings (such as Google Maps profiles) are linked
                directly once an official profile URL is connected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews List + Submission Form */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-3xl font-bold text-[#071D38]">
                Published Client Testimonials
              </h2>
              {VERIFIED_TESTIMONIALS.length > 0 ? (
                <div className="space-y-4">
                  {VERIFIED_TESTIMONIALS.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-lg border border-[#E5E0D3] bg-[#F8F5EC]/50 p-6"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-semibold text-[#071D38]">
                          {item.customerName}
                        </span>
                        <span className="text-xs font-medium text-[#D9A62E]">
                          {item.rating} / 5 Stars
                        </span>
                      </div>
                      <p className="text-xs text-[#687586] mb-3">
                        {item.projectCategory} · {item.projectLocation}
                      </p>
                      <p className="text-sm leading-relaxed text-[#182638]">
                        {item.feedback}
                      </p>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[#E5E0D3] bg-[#F8F5EC]/60 p-8 text-center">
                  <p className="font-display text-2xl font-bold text-[#071D38] mb-2">
                    Verified Testimonials Coming Soon
                  </p>
                  <p className="text-sm text-[#687586] leading-relaxed">
                    We do not publish fabricated reviews or unverified star
                    counts. Verified client reviews and Google profile links
                    will appear here as confirmed by {BUSINESS.name}.
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-6" id="submit-feedback">
              <div className="rounded-xl border border-[#E5E0D3] bg-white p-7 sm:p-9 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9A62E]">
                  Share Your Experience
                </p>
                <h2 className="font-display text-3xl font-bold text-[#071D38] mt-1 mb-2">
                  Submit Project Feedback
                </h2>
                <p className="text-sm text-[#687586] mb-6">
                  Worked with Navya Construction on a residential, commercial,
                  resort, or civil project? Submit your feedback below.
                </p>
                <ReviewForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
