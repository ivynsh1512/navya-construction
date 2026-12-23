import { BUSINESS } from "@/data/business";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Cookie Policy | Navya Construction",
  description:
    "Cookie usage and analytics disclosure for the Navya Construction website.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Cookie Policy", path: "/cookie-policy" },
  ];

  return (
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-3xl px-4 lg:px-8 space-y-6">
        <Breadcrumbs items={breadcrumbs} />
        <h1 className="font-display text-4xl font-bold text-[#071D38]">
          Cookie Policy
        </h1>
        <p className="text-xs text-[#687586]">Last updated: December 2026</p>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#182638]">
          <p>
            {BUSINESS.name} keeps website tracking minimal. Essential technical
            cookies or browser storage may be used to deliver pages securely and
            remember basic form interactions.
          </p>
          <p>
            Where Google Analytics 4 is enabled via site configuration, aggregate
            usage cookies help us understand which construction guides and service
            pages visitors find useful. You can control or disable cookies at any
            time through your browser settings.
          </p>
        </div>
      </div>
    </section>
  );
}
