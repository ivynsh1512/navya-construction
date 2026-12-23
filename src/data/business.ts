export const BUSINESS = {
  name: "Navya Construction",
  legalName: "Navya Construction",
  tagline: "Building a Better Tomorrow",
  representative: "Nawab Ansari",
  phoneDisplay: "+91 88648 49626",
  phoneHref: "tel:+918864849626",
  whatsappNumber: "918864849626",
  emailPlaceholder: "enquiries@navyaconstruction.in",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://navyaconstruction.in",
  googleReviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL || "",
  primaryLocations: [
    {
      name: "Haridwar",
      state: "Uttarakhand",
      slug: "haridwar",
      description:
        "Residential, commercial, hotel, ashram, and civil construction services across Haridwar and nearby corridors.",
    },
    {
      name: "Rishikesh",
      state: "Uttarakhand",
      slug: "rishikesh",
      description:
        "Boutique resort, wellness retreat, homestay, hotel, and residential construction tailored for Rishikesh's foothill terrain.",
    },
    {
      name: "Dehradun",
      state: "Uttarakhand",
      slug: "dehradun",
      description:
        "Custom villas, independent homes, commercial complexes, and hospitality developments across Dehradun.",
    },
  ],
  coreServices: [
    "Residential Construction",
    "Commercial Construction",
    "Resort Construction",
    "Hotel Construction",
    "Civil Construction Work",
    "Renovation and Repair",
    "Building Construction",
    "Construction and Development Projects",
  ],
  processSteps: [
    {
      step: "01",
      title: "Initial Discussion",
      description:
        "We begin with a phone or WhatsApp consultation with Nawab Ansari to understand your project type, location in Uttarakhand, and overall goals.",
    },
    {
      step: "02",
      title: "Project Requirements",
      description:
        "We review plot dimensions, architectural drawings (if available), room counts, hospitality or commercial needs, and preferred specifications.",
    },
    {
      step: "03",
      title: "Site Assessment",
      description:
        "An on-site inspection in Haridwar, Rishikesh, Dehradun, or nearby areas evaluates access, soil/terrain conditions, and utility readiness.",
    },
    {
      step: "04",
      title: "Planning and Quotation",
      description:
        "We prepare a structured scope of work, material specification outline, and stage-wise construction quotation for your review.",
    },
    {
      step: "05",
      title: "Construction Execution",
      description:
        "Coordinated civil, structural, masonry, plumbing, electrical, and finishing works with regular progress updates.",
    },
    {
      step: "06",
      title: "Project Handover",
      description:
        "Final walkthrough, finishing checks, and handover of the completed residential, commercial, or hospitality structure.",
    },
  ],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello Navya Construction, I would like to discuss a construction project in Uttarakhand. Please share more information.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}
