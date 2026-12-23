import { NextResponse } from "next/server";
import { BUSINESS } from "@/data/business";
import { SERVICES } from "@/data/services";
import { LOCATION_PAGES } from "@/data/locations";
import { PROJECTS } from "@/data/projects";
import { BLOG_POSTS } from "@/data/blogs";
import { SEO_GUIDE_PAGES } from "@/data/seoGuides";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [
    { type: "main.xml" },
    { type: "services.xml" },
    { type: "locations.xml" },
    { type: "projects.xml" },
    { type: "blogs.xml" },
  ];
}

interface UrlEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
}

function renderUrlSet(entries: UrlEntry[]) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ type: string }> }
) {
  const { type } = await context.params;
  const now = new Date().toISOString().split("T")[0];
  let entries: UrlEntry[] = [];

  switch (type) {
    case "main.xml":
      entries = [
        "/",
        "/about-us",
        "/services",
        "/projects",
        "/locations",
        "/blog",
        "/review",
        "/contact-us",
        "/frequently-asked-questions",
        "/privacy-policy",
        "/terms-and-conditions",
        "/cookie-policy",
      ].map((path) => ({
        loc: `${BUSINESS.siteUrl}${path === "/" ? "/" : `${path}/`}`,
        lastmod: now,
        changefreq: path === "/" ? "weekly" : "monthly",
        priority: path === "/" ? "1.0" : "0.8",
      }));
      break;

    case "services.xml":
      entries = [
        ...SERVICES.map((s) => ({
          loc: `${BUSINESS.siteUrl}/${s.slug}/`,
          lastmod: now,
          changefreq: "monthly",
          priority: "0.9",
        })),
        ...SEO_GUIDE_PAGES.map((g) => ({
          loc: `${BUSINESS.siteUrl}/${g.slug}/`,
          lastmod: now,
          changefreq: "monthly",
          priority: "0.9",
        })),
      ];
      break;

    case "locations.xml":
      entries = LOCATION_PAGES.map((l) => ({
        loc: `${BUSINESS.siteUrl}/${l.slug}/`,
        lastmod: now,
        changefreq: "monthly",
        priority: "0.8",
      }));
      break;

    case "projects.xml":
      entries = PROJECTS.map((p) => ({
        loc: `${BUSINESS.siteUrl}/projects/${p.slug}/`,
        lastmod: now,
        changefreq: "monthly",
        priority: "0.8",
      }));
      break;

    case "blogs.xml":
      entries = BLOG_POSTS.map((b) => ({
        loc: `${BUSINESS.siteUrl}/blog/${b.slug}/`,
        lastmod: b.updatedAt,
        changefreq: "monthly",
        priority: "0.7",
      }));
      break;

    default:
      return new NextResponse("Not Found", { status: 404 });
  }

  return new NextResponse(renderUrlSet(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
