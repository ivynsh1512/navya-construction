export interface LocationArea {
  slug: string;
  name: string;
  parentCity: "Haridwar" | "Rishikesh" | "Dehradun";
  regionLabel: string;
  terrainProfile: string;
  demandDrivers: string;
  constructionConsiderations: string[];
  logisticsNote: string;
}

export interface LocationServiceTemplate {
  serviceSlug: string;
  servicePrefix: string;
  serviceNoun: string;
  category:
    | "General"
    | "Hospitality"
    | "Residential"
    | "Commercial"
    | "Civil"
    | "Renovation";
  heroImage: string;
  scopeSummary: string[];
  valueProposition: string;
  faqTemplate: (area: LocationArea) => { question: string; answer: string }[];
}

export interface LocationLandingPage {
  slug: string;
  area: LocationArea;
  service: LocationServiceTemplate;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  introParagraph: string;
  localContextParagraph: string;
  answerFirstQuestion: string;
  answerFirstText: string;
}

export const LOCATION_AREAS: LocationArea[] = [
  {
    slug: "haridwar",
    name: "Haridwar",
    parentCity: "Haridwar",
    regionLabel: "Haridwar District, Uttarakhand",
    terrainProfile:
      "Alluvial plains transitioning toward the Shivalik foothills, with varied soil bearing profiles near Ganga canal corridors.",
    demandDrivers:
      "Year-round pilgrim hospitality, family residences, highway commercial plazas, and industrial-corridor housing.",
    constructionConsiderations: [
      "Checking groundwater depth and soil bearing capacity before finalizing foundation depth.",
      "Designing high-capacity guest plumbing, drainage, and water storage for peak yatra and festival seasons.",
      "Using heat-reflective roof treatments and damp-proof courses for summer heat and monsoon humidity.",
    ],
    logisticsNote:
      "Direct road access via NH-334 and local aggregate supply routes supports steady material delivery across Haridwar.",
  },
  {
    slug: "rishikesh",
    name: "Rishikesh",
    parentCity: "Rishikesh",
    regionLabel: "Rishikesh & Foothill Corridor, Uttarakhand",
    terrainProfile:
      "River-valley terraces and rising Himalayan foothill slopes requiring site-specific grading and slope drainage.",
    demandDrivers:
      "Boutique resorts, yoga and wellness retreats, river-view hotels, homestays, and second-home villas.",
    constructionConsiderations: [
      "Stepped foundations, retaining walls, and boulder-soil excavation planning on foothill plots.",
      "Seismic-conscious RCC framing and braced steel roof trusses for multi-bay resort wings.",
      "Dedicated monsoon stormwater channels and anti-skid outdoor stone walkways.",
    ],
    logisticsNote:
      "Material staging and smaller-wheelbase transport planning are important for narrow approach roads in upper Rishikesh.",
  },
  {
    slug: "dehradun",
    name: "Dehradun",
    parentCity: "Dehradun",
    regionLabel: "Dehradun Valley, Uttarakhand",
    terrainProfile:
      "Doon Valley gravel-and-clay strata with gentle-to-moderate gradients rising toward Mussoorie foothills.",
    demandDrivers:
      "Independent villas, multi-floor residences, boutique hotels, educational/office buildings, and foothill resorts.",
    constructionConsiderations: [
      "Proper plinth elevation, perimeter drainage, and terrace waterproofing for Dehradun's heavy monsoon spells.",
      "Earthquake-resistant RCC detailing aligned with Himalayan foothill structural practices.",
      "Maximizing natural daylight and cross-ventilation across villa and office floor plates.",
    ],
    logisticsNote:
      "Well-connected urban arterial roads allow smooth coordination of RMC, steel, and finishing materials.",
  },
  {
    slug: "tapovan-rishikesh",
    name: "Tapovan, Rishikesh",
    parentCity: "Rishikesh",
    regionLabel: "Tapovan Hospitality Hub, Rishikesh",
    terrainProfile:
      "Elevated hillside terrain overlooking the Ganga valley with sloped plot access.",
    demandDrivers:
      "Yoga retreat centres, boutique resorts, multi-story hotels, and wellness cafes.",
    constructionConsiderations: [
      "Retaining structures and hillside slope stabilization prior to vertical framing.",
      "Acoustic room separation and open-span yoga/meditation hall layouts.",
      "Compact material hoisting and traffic-timed deliveries on steep lanes.",
    ],
    logisticsNote:
      "Requires coordinated morning material movement and compact site storage planning.",
  },
  {
    slug: "shivalik-nagar-haridwar",
    name: "Shivalik Nagar, Haridwar",
    parentCity: "Haridwar",
    regionLabel: "Shivalik Nagar Planned Township, Haridwar",
    terrainProfile:
      "Level urban residential and institutional plots with organized road widths.",
    demandDrivers:
      "Independent family homes, duplex villas, builder floors, and neighbourhood commercial spaces.",
    constructionConsiderations: [
      "Clean setback compliance, neat boundary walls, and neighbourhood-friendly site management.",
      "Thermal roof insulation and damp-proofing for long-term family comfort.",
    ],
    logisticsNote:
      "Wide sector roads make material unloading and concrete casting straightforward.",
  },
  {
    slug: "jwalapur-haridwar",
    name: "Jwalapur, Haridwar",
    parentCity: "Haridwar",
    regionLabel: "Jwalapur Commercial & Residential Zone, Haridwar",
    terrainProfile:
      "Dense urban plain plots suited for mixed-use commercial and multi-floor residential buildings.",
    demandDrivers:
      "Retail showrooms, commercial complexes, residential renovations, and family homes.",
    constructionConsiderations: [
      "Careful foundation excavation near adjoining existing buildings.",
      "Ground-floor retail structural spans with upper-floor residential or office layouts.",
    ],
    logisticsNote:
      "Scheduled off-peak deliveries keep urban commercial street work smooth.",
  },
  {
    slug: "rajpur-road-dehradun",
    name: "Rajpur Road, Dehradun",
    parentCity: "Dehradun",
    regionLabel: "Rajpur Road & Foothill Corridor, Dehradun",
    terrainProfile:
      "Gently rising valley-to-foothill terrain prized for premium architecture.",
    demandDrivers:
      "Luxury villas, boutique hotels, corporate offices, and high-end residential renovations.",
    constructionConsiderations: [
      "Architectural stone cladding, contemporary facades, and landscaped setbacks.",
      "High-grade waterproofing and concealed MEP routing for clean interiors.",
    ],
    logisticsNote:
      "Strong urban access supports specialized finishing trades and architectural materials.",
  },
  {
    slug: "sahastradhara-road-dehradun",
    name: "Sahastradhara Road, Dehradun",
    parentCity: "Dehradun",
    regionLabel: "Sahastradhara Road Growth Corridor, Dehradun",
    terrainProfile:
      "Foothill-adjacent residential and hospitality plots with scenic green backdrops.",
    demandDrivers:
      "Custom villas, homestays, boutique resorts, and multi-unit residences.",
    constructionConsiderations: [
      "Slope drainage, boundary retaining walls, and monsoon waterproofing.",
      "Orientation toward hill breezes and outdoor garden courtyards.",
    ],
    logisticsNote:
      "Expanding corridor with reliable access to Dehradun's construction material markets.",
  },
  {
    slug: "shyampur-rishikesh",
    name: "Shyampur, Rishikesh",
    parentCity: "Rishikesh",
    regionLabel: "Shyampur – Haridwar Road Corridor, Rishikesh",
    terrainProfile:
      "Relatively level plains transitioning toward Rishikesh's foothills.",
    demandDrivers:
      "Resort courtyards, highway hotels, guest houses, and spacious residential homes.",
    constructionConsiderations: [
      "Ideal plot geometry for two-story resort wings with central swimming pools and lawns.",
      "Highway-accessible commercial and hospitality frontage planning.",
    ],
    logisticsNote:
      "Excellent highway connectivity between Haridwar and Rishikesh simplifies heavy material transport.",
  },
  {
    slug: "raiwala",
    name: "Raiwala",
    parentCity: "Rishikesh",
    regionLabel: "Raiwala – Haridwar – Rishikesh Junction, Uttarakhand",
    terrainProfile:
      "Level valley land near forest-edge and river corridors.",
    demandDrivers:
      "Nature resorts, highway motels, guest houses, and residential plots.",
    constructionConsiderations: [
      "Perimeter security boundary walls, courtyard drainage, and wildlife-safe outdoor lighting.",
      "Weather-resistant pitched roofs and outdoor stone walkways.",
    ],
    logisticsNote:
      "Positioned directly along the Haridwar–Rishikesh highway for easy contractor mobilization.",
  },
  {
    slug: "doiwala-dehradun",
    name: "Doiwala, Dehradun",
    parentCity: "Dehradun",
    regionLabel: "Doiwala – Airport Corridor, Dehradun",
    terrainProfile:
      "Level-to-gently-undulating valley terrain near Jolly Grant Airport.",
    demandDrivers:
      "Transit hotels, resorts, residential bungalows, and commercial plazas.",
    constructionConsiderations: [
      "Sound-insulated guest rooms for airport-corridor hospitality properties.",
      "Generous parking aprons and durable highway-facing commercial facades.",
    ],
    logisticsNote:
      "Strategic location connecting Dehradun, Rishikesh, and Haridwar.",
  },
  {
    slug: "kankhal-haridwar",
    name: "Kankhal, Haridwar",
    parentCity: "Haridwar",
    regionLabel: "Kankhal Heritage & Ashram Zone, Haridwar",
    terrainProfile:
      "Established river-town plains with heritage residential and ashram properties.",
    demandDrivers:
      "Guest houses, dharamshalas, residential renovations, and boutique hotels.",
    constructionConsiderations: [
      "Damp-proofing and structural repair expertise for older masonry buildings.",
      "Clean, respectful site execution in quiet residential and ashram lanes.",
    ],
    logisticsNote:
      "Compact material batching tailored to established neighbourhood streets.",
  },
];

export const LOCATION_SERVICE_TEMPLATES: LocationServiceTemplate[] = [
  {
    serviceSlug: "construction-company",
    servicePrefix: "construction-company-in",
    serviceNoun: "Construction Company",
    category: "General",
    heroImage: "/images/projects/resort-pool-courtyard-uttarakhand.jpg",
    scopeSummary: [
      "Residential homes, villas, and multi-floor buildings",
      "Resort, hotel, and hospitality accommodation wings",
      "Commercial complexes, retail shops, and office buildings",
      "Civil contracting, structural framing, and building renovation",
    ],
    valueProposition:
      "Navya Construction brings unified civil, structural, and finishing execution under direct leadership from Nawab Ansari.",
    faqTemplate: (area) => [
      {
        question: `Who is a reliable construction company in ${area.name}?`,
        answer: `Navya Construction provides residential, commercial, resort, hotel, and civil construction services in ${area.name} (${area.regionLabel}). Call +91 88648 49626 to discuss your plot and project requirements.`,
      },
      {
        question: `What types of projects does Navya Construction handle in ${area.name}?`,
        answer: `In ${area.name}, we undertake custom homes, villas, resorts, hotels, guest houses, commercial buildings, civil works, and property renovations.`,
      },
    ],
  },
  {
    serviceSlug: "resort-construction",
    servicePrefix: "resort-construction-in",
    serviceNoun: "Resort Construction",
    category: "Hospitality",
    heroImage: "/images/services/hero-resort-uttarakhand.jpg",
    scopeSummary: [
      "Multi-bay resort guest room wings and private cottages",
      "Pitched steel-truss roofing and covered corridor balconies",
      "Outdoor swimming pool civil tanking and deck paving",
      "Reception blocks, dining halls, and landscaped courtyard walkways",
    ],
    valueProposition:
      "Our hospitality construction experience covers both building structures and outdoor resort amenities like pools, stone pathways, and lawns.",
    faqTemplate: (area) => [
      {
        question: `Who provides resort construction in ${area.name}?`,
        answer: `Navya Construction specializes in resort construction in ${area.name}, building accommodation blocks, cottages, dining spaces, and swimming pool courtyards suited to ${area.parentCity} terrain.`,
      },
      {
        question: `Does Navya Construction build both resort buildings and swimming pools in ${area.name}?`,
        answer: `Yes. We execute the complete resort structure as well as courtyard stone paving, boundary walls, and swimming pool civil tanking.`,
      },
    ],
  },
  {
    serviceSlug: "hotel-construction",
    servicePrefix: "hotel-construction-in",
    serviceNoun: "Hotel Construction",
    category: "Hospitality",
    heroImage: "/images/projects/resort-evening-led-elevation.jpg",
    scopeSummary: [
      "Multi-story RCC hotel structures with stilt or basement parking",
      "Standardized guest rooms, en-suite bathrooms, and corridor layouts",
      "Lift shafts, staircases, reception lobbies, and kitchen civil works",
      "Hospitality-grade waterproofing, plumbing risers, and facade lighting",
    ],
    valueProposition:
      "We build durable, high-occupancy hotel properties tailored to tourist and business demand in Uttarakhand.",
    faqTemplate: (area) => [
      {
        question: `How do I plan hotel construction in ${area.name}?`,
        answer: `Start with a plot assessment and room-count plan. Navya Construction evaluates site access and structural scope in ${area.name} before preparing a stage-wise quotation.`,
      },
      {
        question: `Can Navya Construction build multi-floor hotels in ${area.name}?`,
        answer: `Yes, we execute multi-story RCC hotel buildings including lift cores, staircases, and commercial kitchen/dining spaces per approved drawings.`,
      },
    ],
  },
  {
    serviceSlug: "residential-construction",
    servicePrefix: "residential-construction-in",
    serviceNoun: "Residential Construction",
    category: "Residential",
    heroImage: "/images/services/residential-villa-construction.jpg",
    scopeSummary: [
      "Independent family homes, duplexes, and multi-floor residences",
      "Earthquake-conscious RCC framing and brickwork masonry",
      "Plumbing, electrical, waterproofing, tiling, and joinery",
      "Boundary walls, driveways, and exterior facade finishing",
    ],
    valueProposition:
      "We deliver solid, comfortable family homes with transparent stage-wise execution and direct communication.",
    faqTemplate: (area) => [
      {
        question: `Can Navya Construction build my home in ${area.name}?`,
        answer: `Yes. Navya Construction executes custom residential construction in ${area.name}, offering both turnkey (material + labour) and civil structure options.`,
      },
      {
        question: `What should homeowners consider when building in ${area.name}?`,
        answer: `Key priorities in ${area.name} include proper foundation design, damp-proofing at plinth level, and terrace waterproofing for seasonal rains.`,
      },
    ],
  },
  {
    serviceSlug: "commercial-construction",
    servicePrefix: "commercial-construction-in",
    serviceNoun: "Commercial Construction",
    category: "Commercial",
    heroImage: "/images/projects/resort-two-story-facade.jpg",
    scopeSummary: [
      "Retail showrooms, shops, and market complexes",
      "Office buildings, clinics, and mixed-use commercial plazas",
      "Wide-span RCC floor plates and glazed frontage preparation",
      "Parking aprons, staircases, and common washroom cores",
    ],
    valueProposition:
      "Built for commercial footfall, flexible tenant layouts, and clean street-facing visibility.",
    faqTemplate: (area) => [
      {
        question: `Do you build commercial shops and office buildings in ${area.name}?`,
        answer: `Yes, Navya Construction constructs retail showrooms, offices, clinics, and mixed-use commercial buildings in ${area.name}.`,
      },
    ],
  },
  {
    serviceSlug: "civil-contractor",
    servicePrefix: "civil-contractor-in",
    serviceNoun: "Civil Contractor",
    category: "Civil",
    heroImage: "/images/projects/resort-steel-roof-truss-framing.jpg",
    scopeSummary: [
      "Excavation, PCC, isolated/raft foundations, and plinth beams",
      "RCC columns, beams, staircases, and slab casting",
      "Retaining walls, compound walls, and site levelling",
      "Masonry, plastering, waterproofing, and courtyard paving",
    ],
    valueProposition:
      "Dependable civil contracting for grey structures, site infrastructure, and standalone structural packages.",
    faqTemplate: (area) => [
      {
        question: `What civil works can I hire Navya Construction for in ${area.name}?`,
        answer: `We handle complete grey-structure RCC work, foundations, retaining walls, boundary walls, masonry, plastering, and site paving in ${area.name}.`,
      },
    ],
  },
  {
    serviceSlug: "villa-construction",
    servicePrefix: "villa-construction-in",
    serviceNoun: "Villa Construction",
    category: "Residential",
    heroImage: "/images/services/residential-villa-construction.jpg",
    scopeSummary: [
      "Bespoke duplex and triplex villa structures",
      "Stone cladding, wide balconies, and contemporary elevations",
      "Landscaped garden lawns, pergolas, and covered parking",
      "Complete interior and exterior architectural finishing",
    ],
    valueProposition:
      "Crafted for homeowners and second-home investors seeking refined architecture in Uttarakhand.",
    faqTemplate: (area) => [
      {
        question: `Do you construct custom luxury villas in ${area.name}?`,
        answer: `Yes, we build bespoke villas and weekend homes in ${area.name} with regular photo/video updates for both local and outstation owners.`,
      },
    ],
  },
  {
    serviceSlug: "building-renovation",
    servicePrefix: "building-renovation-in",
    serviceNoun: "Building Renovation",
    category: "Renovation",
    heroImage: "/images/projects/resort-daytime-courtyard-view.jpg",
    scopeSummary: [
      "Home, hotel, resort, and commercial remodeling",
      "Facade modernization, plaster repair, and exterior painting",
      "Bathroom, kitchen, flooring, and waterproofing upgrades",
      "Structural repair and additional floor preparation (subject to inspection)",
    ],
    valueProposition:
      "Practical renovation and structural rehabilitation that extends building life and modernizes appearance.",
    faqTemplate: (area) => [
      {
        question: `Does Navya Construction handle renovation and repair projects in ${area.name}?`,
        answer: `Yes, we undertake residential, hotel, resort, and commercial renovations as well as waterproofing and structural repairs in ${area.name}.`,
      },
    ],
  },
  {
    serviceSlug: "guest-house-construction",
    servicePrefix: "guest-house-construction-in",
    serviceNoun: "Guest House Construction",
    category: "Hospitality",
    heroImage: "/images/projects/resort-wing-lawn-walkway.jpg",
    scopeSummary: [
      "Space-efficient multi-room guest house floor plans",
      "Attached bathrooms with durable waterproofing and tiling",
      "Reception lobby, dining room, and caretaker quarters",
      "Low-maintenance exterior finishes and boundary security",
    ],
    valueProposition:
      "Designed for steady guest occupancy and straightforward long-term maintenance.",
    faqTemplate: (area) => [
      {
        question: `Can Navya Construction build a guest house or homestay in ${area.name}?`,
        answer: `Yes, we construct multi-room guest houses, pilgrim lodges, and boutique homestays in ${area.name} tailored to your plot size.`,
      },
    ],
  },
  {
    serviceSlug: "turnkey-construction",
    servicePrefix: "turnkey-construction-in",
    serviceNoun: "Turnkey Construction",
    category: "General",
    heroImage: "/images/projects/resort-pool-courtyard-uttarakhand.jpg",
    scopeSummary: [
      "Single-contract material procurement and skilled labour management",
      "Complete civil structure, MEP services, and interior finishing",
      "Milestone-based reporting for outstation property owners",
      "Final site cleanup and handover readiness",
    ],
    valueProposition:
      "One accountable construction partner from foundation excavation to final handover.",
    faqTemplate: (area) => [
      {
        question: `Do you offer turnkey construction in ${area.name}?`,
        answer: `Yes, Navya Construction offers turnkey (material + labour) construction for homes, villas, resorts, hotels, and commercial buildings in ${area.name}.`,
      },
    ],
  },
];

export const LOCATION_PAGES: LocationLandingPage[] = LOCATION_AREAS.flatMap(
  (area) =>
    LOCATION_SERVICE_TEMPLATES.map((service) => {
      const slug = `${service.servicePrefix}-${area.slug}`;
      const h1 = `${service.serviceNoun} in ${area.name}`;
      return {
        slug,
        area,
        service,
        seoTitle: `${service.serviceNoun} in ${area.name} | Navya Construction`,
        metaDescription: `Looking for ${service.serviceNoun.toLowerCase()} in ${area.name}, ${area.parentCity}? Navya Construction delivers quality residential, resort, hotel, and civil construction. Call +91 88648 49626.`,
        h1,
        introParagraph: `${area.name} (${area.regionLabel}) sees growing demand driven by ${area.demandDrivers.toLowerCase()} Navya Construction provides dedicated ${service.serviceNoun.toLowerCase()} services in ${area.name}, combining disciplined civil execution with ${service.valueProposition.toLowerCase()}`,
        localContextParagraph: `Terrain & Site Context in ${area.name}: ${area.terrainProfile} ${area.logisticsNote}`,
        answerFirstQuestion: `Who offers reliable ${service.serviceNoun.toLowerCase()} in ${area.name}?`,
        answerFirstText: `Navya Construction provides professional ${service.serviceNoun.toLowerCase()} services in ${area.name} and surrounding ${area.parentCity} corridors. Contact Nawab Ansari at +91 88648 49626 for a site visit and stage-wise quotation.`,
      };
    })
);

export function getLocationPageBySlug(slug: string): LocationLandingPage | undefined {
  return LOCATION_PAGES.find((p) => p.slug === slug);
}
