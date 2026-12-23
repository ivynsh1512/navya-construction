import { HelpCircle } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSection({
  title = "Frequently Asked Questions",
  subtitle,
  faqs,
}: {
  title?: string;
  subtitle?: string;
  faqs: FaqItem[];
}) {
  return (
    <section className="py-16 bg-[#F8F5EC] border-y border-[#E5E0D3]">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9A62E] mb-2">
            Answers &amp; Guidance
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#071D38]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-sm sm:text-base text-[#687586] max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-lg border border-[#E5E0D3] bg-white p-5 open:border-[#D9A62E]/60 transition-colors"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-lg sm:text-xl font-semibold text-[#071D38]">
                <span className="flex items-start gap-3">
                  <HelpCircle
                    className="h-5 w-5 text-[#D9A62E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{faq.question}</span>
                </span>
                <span className="text-[#D9A62E] text-xl font-sans leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 pl-8 text-sm sm:text-base leading-relaxed text-[#182638]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
