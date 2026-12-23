import { NextResponse } from "next/server";
import { BUSINESS } from "@/data/business";

export const dynamic = "force-static";

export async function GET() {
  const sitemaps = [
    `${BUSINESS.siteUrl}/sitemaps/main.xml`,
    `${BUSINESS.siteUrl}/sitemaps/services.xml`,
    `${BUSINESS.siteUrl}/sitemaps/locations.xml`,
    `${BUSINESS.siteUrl}/sitemaps/projects.xml`,
    `${BUSINESS.siteUrl}/sitemaps/blogs.xml`,
  ];

  const now = new Date().toISOString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps
  .map(
    (loc) => `  <sitemap>
    <loc>${loc}</loc>
    <lastmod>${now}</lastmod>
  </sitemap>`
  )
  .join("\n")}
</sitemapindex>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
