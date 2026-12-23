import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CtaBanner } from "@/components/common/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Construction Projects & Resort Showcases | Navya Construction",
  description:
    "Explore Navya Construction's resort, hotel, and civil construction showcases across Uttarakhand, featuring multi-bay resort wings, steel roof trusses, and pool courtyards.",
  path: "/projects",
});

export default function ProjectsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
            Visual Portfolio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E3A5F]">
            Construction &amp; Hospitality Showcases
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#334155] leading-relaxed">
            Explore supplied project photographs illustrating multi-bay resort
            wings, steel roof truss framing, exterior lighting elevations, and
            landscaped swimming pool courtyards.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E7DFCE] bg-white hover:shadow-lg transition-shadow"
              >
                <div className="relative h-60 w-full bg-[#FAF7F0]">
                  <Image
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 border border-[#D9A62E]/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1E3A5F]">
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-[#687586] mb-1">
                    {project.location}
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D9A62E] mb-2">
                    {project.status}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#071D38] mb-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hover:text-[#D9A62E] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-[#687586] flex-1">
                    {project.shortDescription}
                  </p>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#071D38] hover:text-[#D9A62E]"
                  >
                    View Project Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
