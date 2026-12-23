import { BUSINESS } from "@/data/business";

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BUSINESS.siteUrl}/#organization`,
    name: BUSINESS.name,
    url: BUSINESS.siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${BUSINESS.siteUrl}/images/brand/navya-construction-logo.jpg`,
    },
    slogan: BUSINESS.tagline,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS.phoneDisplay,
      contactType: "customer service",
      areaServed: "IN-UT",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BUSINESS.siteUrl}/#website`,
    url: BUSINESS.siteUrl,
    name: BUSINESS.name,
    description: `${BUSINESS.name} — Residential, Commercial, Resort, Hotel & Civil Construction in Haridwar, Rishikesh & Dehradun, Uttarakhand.`,
    publisher: {
      "@id": `${BUSINESS.siteUrl}/#organization`,
    },
  };
}

export function buildLocalBusinessSchema(areaServed?: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${BUSINESS.siteUrl}/#localbusiness`,
    name: BUSINESS.name,
    url: BUSINESS.siteUrl,
    image: `${BUSINESS.siteUrl}/images/projects/resort-pool-courtyard-uttarakhand.jpg`,
    telephone: BUSINESS.phoneDisplay,
    areaServed: (areaServed || ["Haridwar", "Rishikesh", "Dehradun"]).map((city) => ({
      "@type": "City",
      name: city,
      containedInPlace: {
        "@type": "State",
        name: "Uttarakhand",
      },
    })),
    knowsAbout: BUSINESS.coreServices,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS.phoneDisplay,
      contactType: "sales",
      areaServed: "Uttarakhand",
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${BUSINESS.siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
  areaServed = ["Haridwar", "Rishikesh", "Dehradun"],
}: {
  name: string;
  description: string;
  path: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${BUSINESS.siteUrl}${path}`,
    provider: {
      "@id": `${BUSINESS.siteUrl}/#organization`,
    },
    areaServed: areaServed.map((city) => ({
      "@type": "City",
      name: city,
    })),
  };
}

export function buildArticleSchema({
  title,
  description,
  path,
  datePublished,
  dateModified,
  image,
  category,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  image: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${BUSINESS.siteUrl}${path}`,
    image: image.startsWith("http") ? image : `${BUSINESS.siteUrl}${image}`,
    datePublished,
    dateModified,
    articleSection: category,
    author: {
      "@type": "Organization",
      name: `${BUSINESS.name} Editorial Team`,
    },
    publisher: {
      "@id": `${BUSINESS.siteUrl}/#organization`,
    },
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
