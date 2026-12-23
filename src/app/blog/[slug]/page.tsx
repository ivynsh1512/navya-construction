import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, User, CheckCircle2 } from "lucide-react";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/common/FaqSection";
import { CtaBanner } from "@/components/common/CtaBanner";
import {
  buildBreadcrumbSchema,
  buildArticleSchema,
  buildFaqSchema,
} from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    image: post.heroImage,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  const relatedArticles = BLOG_POSTS.filter(
    (b) => b.category === post.category && b.slug !== post.slug
  ).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema(breadcrumbs),
          buildArticleSchema({
            title: post.title,
            description: post.metaDescription,
            path: `/blog/${post.slug}`,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            image: post.heroImage,
            category: post.category,
          }),
          buildFaqSchema(post.faqs),
        ]}
      />

      <article>
        <header className="bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-18">
          <div className="mx-auto max-w-4xl px-4 lg:px-8">
            <Breadcrumbs items={breadcrumbs} />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-3">
              {post.category}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1E3A5F] leading-tight">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-[#5B6778]">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-[#D9A62E]" />
                Navya Construction Editorial Team
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#D9A62E]" />
                Published: {post.publishedAt} (Updated: {post.updatedAt})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#D9A62E]" />
                {post.readTime}
              </span>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8 space-y-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E7DFCE] bg-[#FAF7F0]">
            <Image
              src={post.heroImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <p className="text-base sm:text-lg leading-relaxed text-[#182638]">
            {post.intro}
          </p>

          {/* AEO Answer-First Summary */}
          <div className="rounded-xl border border-[#D9A62E]/40 bg-[#F8F5EC] p-6">
            <h2 className="font-display text-2xl font-bold text-[#071D38] mb-2">
              {post.answerFirstQuestion}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#182638]">
              {post.answerFirstText}
            </p>
          </div>

          {/* Article Sections */}
          <div className="space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071D38]">
                  {sec.heading}
                </h2>
                <p className="text-base leading-relaxed text-[#182638]">
                  {sec.body}
                </p>
                {sec.bullets && (
                  <ul className="space-y-2.5 pt-2">
                    {sec.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-[#182638]"
                      >
                        <CheckCircle2 className="h-5 w-5 text-[#D9A62E] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Internal Links Box */}
          <div className="rounded-xl border border-[#E5E0D3] bg-[#F8F5EC]/60 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D9A62E]">
                Explore Related Services &amp; Locations
              </p>
              <p className="text-sm text-[#182638] mt-1">
                Planning a project in Uttarakhand? View our dedicated service and
                city pages.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href={post.relatedServiceHref}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#D9A62E] px-4 py-2 text-xs font-semibold text-[#1E293B] hover:bg-[#F5D782]"
              >
                {post.relatedServiceLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={post.relatedLocationHref}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#071D38]/25 bg-white px-4 py-2 text-xs font-semibold text-[#071D38] hover:border-[#D9A62E]"
              >
                {post.relatedLocationLabel}
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <section className="pt-6 border-t border-[#E5E0D3]">
              <h2 className="font-display text-2xl font-bold text-[#071D38] mb-5">
                More in {post.category}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="rounded-lg border border-[#E5E0D3] p-4 hover:border-[#D9A62E] transition-colors"
                  >
                    <h3 className="font-display text-lg font-bold text-[#071D38] mb-1.5">
                      {rel.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#D9A62E]">
                      Read Article →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>

      <FaqSection title="Key Questions Answered" faqs={post.faqs} />
      <CtaBanner />
    </>
  );
}
