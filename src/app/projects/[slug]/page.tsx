import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CtaBanner } from "@/components/common/CtaBanner";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  return buildPageMetadata({
    title: `${project.title} | Navya Construction`,
    description: project.shortDescription,
    path: `/projects/${project.slug}`,
    image: project.images[0]?.src,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
            {project.category} · {project.status}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1E3A5F] max-w-4xl">
            {project.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#5B6778]">
            Location Context: {project.location}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 space-y-12">
          {/* Gallery */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {project.images.map((img) => (
              <figure
                key={img.src}
                className="overflow-hidden rounded-xl border border-[#E7DFCE] bg-[#FAF7F0]"
              >
                <div className="relative aspect-[4/3] w-full bg-[#FAF7F0]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-3.5 text-xs text-[#687586]">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Description & Details */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#071D38] mb-3">
                  Construction Overview
                </h2>
                <p className="text-base leading-relaxed text-[#182638]">
                  {project.fullDescription}
                </p>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-[#071D38] mb-3">
                  Scope of Work Highlighted
                </h3>
                <ul className="space-y-2.5">
                  {project.scopeOfWork.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#182638]">
                      <CheckCircle2 className="h-5 w-5 text-[#D9A62E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-[#E5E0D3] bg-[#F8F5EC] p-6">
                <h3 className="font-display text-2xl font-bold text-[#071D38] mb-4">
                  Construction Details
                </h3>
                <dl className="space-y-3">
                  {project.constructionDetails.map((detail) => (
                    <div
                      key={detail.label}
                      className="border-b border-[#E5E0D3] pb-2.5 last:border-0 last:pb-0"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#687586]">
                        {detail.label}
                      </dt>
                      <dd className="text-sm font-semibold text-[#071D38] mt-0.5">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-xl border border-[#E5E0D3] bg-white p-6">
                <h3 className="font-display text-xl font-bold text-[#071D38] mb-3">
                  Related Services
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.relatedServices.map((rel) => (
                    <Link
                      key={rel.href}
                      href={rel.href}
                      className="inline-flex items-center gap-1 rounded-md border border-[#E5E0D3] bg-[#F8F5EC] px-3 py-1.5 text-xs font-semibold text-[#071D38] hover:border-[#D9A62E]"
                    >
                      {rel.label}
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        whatsappMessage={`Hello Navya Construction, I saw your "${project.title}" showcase and would like to discuss a similar project.`}
      />
    </>
  );
}
