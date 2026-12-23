import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { CtaBanner } from "@/components/common/CtaBanner";

export const metadata = buildPageMetadata({
  title: "Frequently Asked Questions | Navya Construction",
  description:
    "50+ practical answers on resort construction, hotel building, residential homes, commercial projects, civil work, renovation, site visits, and quotations in Uttarakhand.",
  path: "/frequently-asked-questions",
});

const FAQ_GROUPS = [
  {
    category: "Company & Service Areas",
    items: [
      {
        question: "Who is Navya Construction?",
        answer:
          "Navya Construction is a construction and civil works contractor represented by Nawab Ansari, serving Haridwar, Rishikesh, Dehradun, and confirmed surrounding areas in Uttarakhand.",
      },
      {
        question: "Which cities and corridors do you serve?",
        answer:
          "Our primary service areas are Haridwar (including Shivalik Nagar, Jwalapur, Kankhal), Rishikesh (including Tapovan, Shyampur, Raiwala), and Dehradun (including Rajpur Road, Sahastradhara Road, Doiwala).",
      },
      {
        question: "Who is the main point of contact at Navya Construction?",
        answer:
          "You can speak directly with Nawab Ansari at +91 88648 49626 via phone call or WhatsApp.",
      },
      {
        question: "What construction categories does Navya Construction handle?",
        answer:
          "We handle resort construction, hotel construction, residential construction, commercial construction, civil construction work, renovation and repair, building construction, and turnkey development projects.",
      },
      {
        question: "Do you accept projects outside Haridwar, Rishikesh, and Dehradun?",
        answer:
          "Nearby Uttarakhand corridors are considered based on site access and scope. Contact +91 88648 49626 to confirm availability for your plot.",
      },
    ],
  },
  {
    category: "Resort & Hospitality Construction",
    items: [
      {
        question: "Who provides resort construction in Rishikesh?",
        answer:
          "Navya Construction provides resort construction in Rishikesh and surrounding foothill corridors, executing guest wings, cottages, dining blocks, pitched steel-truss roofs, and swimming pool courtyards.",
      },
      {
        question: "Can you build both the resort rooms and the outdoor swimming pool?",
        answer:
          "Yes. We execute building structures as well as swimming pool civil tanking, waterproofing, coping, stone walkways, and lawn landscaping.",
      },
      {
        question: "Do you construct yoga and wellness retreat centres?",
        answer:
          "Yes, we construct retreat accommodation wings, open-span yoga halls, dining blocks, and peaceful courtyard spaces in Rishikesh and Dehradun.",
      },
      {
        question: "How should I plan a hotel construction project in Uttarakhand?",
        answer:
          "Begin with local zoning/setback verification, parking and room-count planning, structural RCC design, and vertical plumbing/electrical shaft coordination before starting excavation.",
      },
      {
        question: "Do you build guest houses and homestays?",
        answer:
          "Yes. We construct multi-room guest houses, pilgrim lodges in Haridwar, and boutique homestays in Rishikesh and Dehradun.",
      },
      {
        question: "What roofing style works well for Uttarakhand resorts?",
        answer:
          "Pitched steel-truss gable roofs with proper thermal insulation and deep eaves shed monsoon rain effectively and give resort wings a classic foothill silhouette.",
      },
    ],
  },
  {
    category: "Residential Construction",
    items: [
      {
        question: "Which construction company offers residential construction in Dehradun and Haridwar?",
        answer:
          "Navya Construction offers residential construction across Dehradun, Haridwar, and Rishikesh for independent homes, duplexes, villas, bungalows, and builder floors.",
      },
      {
        question: "Can you build from architectural drawings I already have?",
        answer:
          "Yes, we execute construction directly from your architect's floor plans and structural drawings.",
      },
      {
        question: "Do you build luxury villas and weekend homes?",
        answer:
          "Yes, we construct custom villas and second homes in Dehradun, Rishikesh, and Haridwar with regular progress photos and videos for outstation owners.",
      },
      {
        question: "Can a single-story house be planned for a future upper floor?",
        answer:
          "Yes, if your structural engineer designs the foundation footings and columns for G+1 or G+2 upfront.",
      },
      {
        question: "Do you construct boundary walls, gates, and driveways?",
        answer:
          "Yes, perimeter boundary walls, reinforced gate pillars, and stone or interlocking-paver driveways are part of our residential civil work.",
      },
    ],
  },
  {
    category: "Commercial Construction",
    items: [
      {
        question: "Where can I find a commercial construction contractor in Haridwar?",
        answer:
          "Navya Construction serves Haridwar, Rishikesh, and Dehradun as a commercial contractor for retail shops, showrooms, office buildings, clinics, and mixed-use complexes.",
      },
      {
        question: "Do you build mixed-use ground-floor shop plus upper-floor residential buildings?",
        answer:
          "Yes, subject to local authority zoning, we execute mixed-use retail-plus-residential or retail-plus-office structures.",
      },
      {
        question: "Can you deliver a warm-shell commercial building ready for tenant fit-out?",
        answer:
          "Yes, we deliver both shell-and-core commercial spaces and fully finished office or retail units.",
      },
      {
        question: "How do you handle commercial facade elevations?",
        answer:
          "We execute clean plastering, glazing openings, stone/cladding accents, signage fascia bands, and exterior lighting.",
      },
    ],
  },
  {
    category: "Civil Work & Structural Engineering",
    items: [
      {
        question: "What does civil construction work include?",
        answer:
          "Civil work covers excavation, PCC, foundations, plinth beams, RCC columns/beams/slabs, retaining walls, brickwork/AAC masonry, plastering, waterproofing, and site paving.",
      },
      {
        question: "Can I hire Navya Construction for grey-structure civil work only?",
        answer:
          "Yes, we undertake both structure-only contracts and complete turnkey building contracts.",
      },
      {
        question: "Why is seismic detailing important in Uttarakhand?",
        answer:
          "Uttarakhand lies in an active seismic zone, so following qualified structural drawings for stirrups, hooks, lap lengths, and concrete curing is essential.",
      },
      {
        question: "Do you build retaining walls on sloped foothill plots?",
        answer:
          "Yes, we construct RCC and stone-masonry retaining walls with proper weep holes and drainage backing.",
      },
      {
        question: "How do you prevent ground-floor wall dampness?",
        answer:
          "We provide proper plinth elevation, damp-proof courses (DPC), anti-termite treatment, and perimeter drainage.",
      },
    ],
  },
  {
    category: "Renovation, Waterproofing & Repair",
    items: [
      {
        question: "What renovation services do you offer?",
        answer:
          "We offer home renovation, hotel renovation, resort refurbishment, commercial shopfront remodeling, terrace/bathroom waterproofing, and structural repair.",
      },
      {
        question: "Can you renovate a hotel floor-by-floor while keeping other floors open?",
        answer:
          "Yes, we can plan phased renovation schedules to minimize disruption during shoulder seasons.",
      },
      {
        question: "Do you inspect roof leakage and wall dampness before quoting?",
        answer:
          "Yes, we inspect the site to diagnose whether moisture comes from terrace drainage, parapet joints, or concealed plumbing.",
      },
      {
        question: "Can you add an extra floor to an existing building?",
        answer:
          "Floor additions are possible only after a qualified structural assessment confirms existing footings and columns can carry the added load.",
      },
    ],
  },
  {
    category: "Site Visits, Quotations & Process",
    items: [
      {
        question: "How do I book a site visit?",
        answer:
          "Call +91 88648 49626, message us on WhatsApp, or submit the quote request form on our Contact page with your plot location.",
      },
      {
        question: "What is your 6-step construction process?",
        answer:
          "1. Initial Discussion, 2. Project Requirements, 3. Site Assessment, 4. Planning and Quotation, 5. Construction Execution, and 6. Project Handover.",
      },
      {
        question: "What details help prepare an accurate construction quotation?",
        answer:
          "Plot location, dimensions, number of floors/rooms, architectural or structural drawings (if available), and preferred material standards.",
      },
      {
        question: "Do you offer turnkey (material + labour) construction?",
        answer:
          "Yes, we offer both turnkey material-inclusive execution and labour-rate civil contracting.",
      },
      {
        question: "How are payments structured during construction?",
        answer:
          "Payments are structured around clear, inspectable construction milestones agreed upon in writing before work begins.",
      },
    ],
  },
];

export default function FaqHubPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Frequently Asked Questions", path: "/frequently-asked-questions" },
  ];

  const allFaqs = FAQ_GROUPS.flatMap((g) => g.items);

  return (
    <>
      <JsonLd data={[buildBreadcrumbSchema(breadcrumbs), buildFaqSchema(allFaqs)]} />

      <section className="bright-hero-pattern border-b border-[#E7DFCE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58E17] mb-2">
            Answer Centre
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E3A5F]">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#334155] leading-relaxed">
            Clear answers on resort, hotel, residential, commercial, civil, and
            renovation construction across Haridwar, Rishikesh, and Dehradun.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 space-y-14">
          {FAQ_GROUPS.map((group) => (
            <div key={group.category}>
              <h2 className="font-display text-3xl font-bold text-[#071D38] border-b border-[#E5E0D3] pb-3 mb-6">
                {group.category}
              </h2>
              <div className="space-y-4">
                {group.items.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-lg border border-[#E5E0D3] bg-[#F8F5EC]/40 p-5 open:bg-white open:border-[#D9A62E]/60"
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-xl font-semibold text-[#071D38]">
                      <span>{item.question}</span>
                      <span className="text-[#D9A62E] font-sans text-xl leading-none group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#182638]">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
