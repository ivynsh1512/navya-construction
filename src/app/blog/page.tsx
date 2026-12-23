import { BLOG_POSTS, BLOG_CATEGORIES } from "@/data/blogs";
import { BlogBrowser } from "@/components/blog/BlogBrowser";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CtaBanner } from "@/components/common/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Construction Resource Centre & Blog | Navya Construction",
  description:
    "Explore 120+ practical guides on resort construction, hotel planning, residential building, commercial construction, materials, budgeting, and Uttarakhand civil engineering.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog & Resource Centre", path: "/blog" },
  ];

  const summaries = BLOG_POSTS.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    publishedAt: p.publishedAt,
    readTime: p.readTime,
    metaDescription: p.metaDescription,
  }));

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
            Knowledge Library
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E3A5F]">
            Construction Resource Centre
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#334155] leading-relaxed">
            {BLOG_POSTS.length} practical guides covering resort, hotel,
            residential, commercial, and civil construction across Haridwar,
            Rishikesh, and Dehradun.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <BlogBrowser posts={summaries} categories={BLOG_CATEGORIES} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
