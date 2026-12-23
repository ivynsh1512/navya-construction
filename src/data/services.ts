export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  category:
    | "Hospitality & Resort"
    | "Residential"
    | "Commercial"
    | "Civil & Structural"
    | "Renovation & Repair";
  seoTitle: string;
  metaDescription: string;
  h1: string;
  answerFirstQuestion: string;
  answerFirstText: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  scopeOfWork: string[];
  considerations: string[];
  benefits: string[];
  faqs: ServiceFaq[];
  relatedServiceSlugs: string[];
  featuredLocationSlugs: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "resort-construction",
    name: "Resort Construction",
    category: "Hospitality & Resort",
    seoTitle: "Resort Construction in Uttarakhand | Navya Construction",
    metaDescription:
      "Professional resort construction in Rishikesh, Haridwar, and Dehradun. Navya Construction builds boutique resorts, cottage wings, pool courtyards, and hospitality blocks.",
    h1: "Resort Construction in Haridwar, Rishikesh & Dehradun",
    answerFirstQuestion: "Who provides resort construction in Rishikesh and Uttarakhand?",
    answerFirstText:
      "Navya Construction provides end-to-end resort construction across Rishikesh, Haridwar, and Dehradun, executing guest room wings, cottages, reception blocks, swimming pool courtyards, and site civil works.",
    intro:
      "Building a resort in Uttarakhand's foothill and river-corridor destinations requires balancing guest comfort, architectural appeal, and terrain-appropriate civil engineering. Navya Construction partners with hospitality owners and investors to construct boutique resorts, multi-bay accommodation wings, landscaped courtyards, and recreational amenities tailored to Haridwar, Rishikesh, and Dehradun.",
    heroImage: "/images/services/hero-resort-uttarakhand.jpg",
    heroImageAlt: "Boutique resort architecture in the foothills of Uttarakhand",
    scopeOfWork: [
      "Site grading, retaining walls, and drainage planning for foothill or riverside plots",
      "Multi-bay guest accommodation wings, cottages, and suite blocks",
      "Reception lobbies, dining halls, kitchen service blocks, and staff quarters",
      "Steel roof truss fabrication and weather-resistant pitched or slab roofing",
      "Outdoor swimming pool civil tanking, tiling, and landscaped stone walkways",
      "Plumbing, STP/septic utility coordination, electrical, and exterior lighting",
    ],
    considerations: [
      "Sloping or uneven terrain near Rishikesh and Dehradun often requires stepped foundations and retaining structures.",
      "Monsoon rainwater drainage and slope protection are essential for long-term courtyard and pathway durability.",
      "Guest-facing acoustics, thermal comfort, and natural ventilation improve year-round occupancy.",
      "Clear separation between guest circulation and back-of-house service corridors keeps operations smooth.",
    ],
    benefits: [
      "Dedicated hospitality construction experience across Uttarakhand's key tourist corridors",
      "Coordinated civil, structural, roofing, and outdoor courtyard execution under one team",
      "Practical material selection suited to local humidity, sun, and seasonal rainfall",
      "Direct communication with Nawab Ansari from site assessment through handover",
    ],
    faqs: [
      {
        question: "What types of resorts does Navya Construction build?",
        answer:
          "We construct boutique resorts, multi-bay two-story resort wings, cottage-style retreats, yoga and wellness resort blocks, and poolside hospitality courtyards across Haridwar, Rishikesh, and Dehradun.",
      },
      {
        question: "Can Navya Construction handle both the building structure and outdoor pool/lawn civil work?",
        answer:
          "Yes. Our scope covers RCC and steel-truss building structures as well as perimeter boundary walls, stone pathways, swimming pool civil tanking, and courtyard development.",
      },
      {
        question: "How do I start a resort construction quotation?",
        answer:
          "Call +91 88648 49626 or send your plot location, approximate room count, and drawings via WhatsApp. We will schedule a site assessment and prepare a stage-wise quotation.",
      },
    ],
    relatedServiceSlugs: [
      "luxury-resort-construction",
      "hotel-construction",
      "hospitality-construction",
      "resort-renovation",
    ],
    featuredLocationSlugs: [
      "resort-construction-in-rishikesh",
      "resort-construction-in-haridwar",
      "resort-construction-in-dehradun",
    ],
  },
  {
    slug: "luxury-resort-construction",
    name: "Luxury Resort Construction",
    category: "Hospitality & Resort",
    seoTitle: "Luxury Resort Construction in Rishikesh & Dehradun | Navya Construction",
    metaDescription:
      "Bespoke luxury resort construction in Uttarakhand. High-finish suites, stone cladding, infinity/courtyard pools, and wellness retreat architecture by Navya Construction.",
    h1: "Luxury Resort Construction in Uttarakhand",
    answerFirstQuestion: "What does luxury resort construction involve in Uttarakhand?",
    answerFirstText:
      "Luxury resort construction combines seismically sound RCC or hybrid steel framing with premium stone/timber finishes, spacious suite layouts, landscaped courtyards, and integrated MEP systems.",
    intro:
      "Upscale travellers visiting Rishikesh, Dehradun, and Haridwar expect refined architecture, quiet suites, and seamless indoor-outdoor spaces. Navya Construction executes luxury resort builds with close attention to facade detailing, natural stone and wood finishes, balcony elevations, and serene courtyard landscapes.",
    heroImage: "/images/projects/resort-pool-courtyard-uttarakhand.jpg",
    heroImageAlt: "Two-story resort wing with swimming pool and landscaped lawn in Uttarakhand",
    scopeOfWork: [
      "Premium suite blocks, private plunge-pool villas, and spa/wellness pavilions",
      "Architectural stone cladding, timber soffits, and custom balcony railings",
      "Landscaped central courtyards, water features, and stone-paved walkways",
      "High-capacity concealed plumbing, hot-water circulation, and electrical distribution",
      "Fine interior plastering, large-format tiling, and acoustic room partitioning",
    ],
    considerations: [
      "Visual orientation toward hill views, gardens, or river valleys guides block placement.",
      "High-grade waterproofing on terraces, wet areas, and pools prevents costly maintenance.",
      "Concealed service routing preserves clean architectural lines across facades.",
    ],
    benefits: [
      "Craftsmanship focused on guest-visible finishes and structural longevity",
      "Experience with hospitality-grade outdoor pools, lawns, and lighting elevations",
      "Transparent milestone tracking for outstation or local resort investors",
    ],
    faqs: [
      {
        question: "Do you work with external resort architects?",
        answer:
          "Yes. We regularly execute construction directly from architectural and structural drawings supplied by your appointed architect or design consultant.",
      },
      {
        question: "Which locations are best suited for luxury resort projects?",
        answer:
          "We actively undertake luxury resort construction in Rishikesh (including Tapovan, Laxman Jhula, and Mohan Chatti corridors), Dehradun foothills, and Haridwar outskirts.",
      },
    ],
    relatedServiceSlugs: [
      "resort-construction",
      "hospitality-construction",
      "hotel-construction",
      "villa-construction",
    ],
    featuredLocationSlugs: [
      "resort-construction-in-rishikesh",
      "resort-construction-in-dehradun",
      "construction-company-in-rishikesh",
    ],
  },
  {
    slug: "hotel-construction",
    name: "Hotel Construction",
    category: "Hospitality & Resort",
    seoTitle: "Hotel Construction Contractor in Haridwar, Rishikesh & Dehradun",
    metaDescription:
      "Multi-story hotel construction contractor in Haridwar, Rishikesh, and Dehradun. Navya Construction builds commercial hotels, pilgrim lodges, and boutique hospitality buildings.",
    h1: "Hotel Construction in Haridwar, Rishikesh & Dehradun",
    answerFirstQuestion: "How should I plan a hotel construction project in Uttarakhand?",
    answerFirstText:
      "Planning a hotel construction project starts with plot zoning, floor-wise room layout, structural RCC design, vertical circulation (stairs/lift shaft), and hospitality-grade plumbing and electrical capacity.",
    intro:
      "From pilgrim-oriented hotels in Haridwar to boutique river-town hotels in Rishikesh and business hotels in Dehradun, Navya Construction delivers multi-story hotel buildings engineered for high occupancy, efficient housekeeping flow, and durable finishes.",
    heroImage: "/images/projects/resort-evening-led-elevation.jpg",
    heroImageAlt: "Evening view of a multi-unit hospitality building with warm balcony lighting",
    scopeOfWork: [
      "RCC framed multi-story hotel structures with basement or stilt parking",
      "Standardized guest room bays, attached bathrooms, and corridor layouts",
      "Lift shafts, fire-escape staircases, and rooftop utility terraces",
      "Commercial kitchen civil works, banquet/dining halls, and reception lobbies",
      "High-load electrical, plumbing risers, overhead water storage, and facade elevation",
    ],
    considerations: [
      "Efficient room-to-corridor ratios maximize revenue-generating keys per floor.",
      "High-traffic lobby flooring, stair treads, and bathroom waterproofing reduce wear.",
      "Parking, fire exit access, and municipal setback norms must be verified before excavation.",
    ],
    benefits: [
      "Structured multi-floor execution suited for urban and highway hotel plots",
      "Consistent quality across repetitive guest rooms and wet areas",
      "Local material and labour coordination across Haridwar, Rishikesh, and Dehradun",
    ],
    faqs: [
      {
        question: "Can Navya Construction build multi-story hotels with lift shafts and basement parking?",
        answer:
          "Yes, we execute RCC framed multi-story hotel buildings including stilt/basement parking, lift cores, and rooftop service areas per your structural drawings.",
      },
      {
        question: "Do you also undertake hotel renovation or adding extra floors?",
        answer:
          "Yes, subject to structural assessment, we handle hotel renovations, room upgrades, and structural extensions. See our Hotel Renovation page for details.",
      },
    ],
    relatedServiceSlugs: [
      "resort-construction",
      "guest-house-construction",
      "hotel-renovation",
      "commercial-construction",
    ],
    featuredLocationSlugs: [
      "hotel-construction-in-haridwar",
      "hotel-construction-in-rishikesh",
      "hotel-construction-in-dehradun",
    ],
  },
  {
    slug: "hospitality-construction",
    name: "Hospitality Construction",
    category: "Hospitality & Resort",
    seoTitle: "Hospitality Construction Services in Uttarakhand | Navya Construction",
    metaDescription:
      "Complete hospitality construction for resorts, hotels, yoga retreats, dharamshalas, and wellness centres in Haridwar, Rishikesh, and Dehradun.",
    h1: "Hospitality Construction in Uttarakhand",
    answerFirstQuestion: "What does hospitality construction cover?",
    answerFirstText:
      "Hospitality construction covers purpose-built guest accommodation, dining halls, wellness pavilions, reception lounges, and landscaped courtyards for resorts, hotels, retreats, and guest houses.",
    intro:
      "Uttarakhand's year-round spiritual, wellness, and adventure tourism creates strong demand for well-built hospitality properties. Navya Construction brings practical civil and finishing expertise to resorts, hotels, yoga centres, and retreat campuses across Haridwar, Rishikesh, and Dehradun.",
    heroImage: "/images/projects/resort-wing-lawn-walkway.jpg",
    heroImageAlt: "Hospitality accommodation wing with landscaped lawn and stone walkway",
    scopeOfWork: [
      "Guest accommodation wings, cottages, and dormitory/retreat blocks",
      "Yoga halls, meditation pavilions, dining areas, and kitchen blocks",
      "Courtyard landscaping, paved pathways, and outdoor seating decks",
      "Waterproofing, plumbing risers, and acoustic room separations",
    ],
    considerations: [
      "Peak tourist seasons require durable materials that withstand continuous guest turnover.",
      "Ventilation, natural light, and outdoor seating add significant guest appeal.",
    ],
    benefits: [
      "Single-point civil and finishing coordination for hospitality promoters",
      "Understanding of local Uttarakhand site logistics and seasonal weather windows",
    ],
    faqs: [
      {
        question: "Do you build yoga and wellness retreat centres in Rishikesh?",
        answer:
          "Yes, we construct retreat accommodation blocks, open-span yoga halls, dining spaces, and courtyard landscaping in and around Rishikesh.",
      },
    ],
    relatedServiceSlugs: [
      "resort-construction",
      "hotel-construction",
      "guest-house-construction",
      "homestay-construction",
    ],
    featuredLocationSlugs: [
      "resort-construction-in-rishikesh",
      "hotel-construction-in-haridwar",
      "hotel-construction-in-dehradun",
    ],
  },
  {
    slug: "guest-house-construction",
    name: "Guest House Construction",
    category: "Hospitality & Resort",
    seoTitle: "Guest House Construction in Haridwar & Rishikesh | Navya Construction",
    metaDescription:
      "Practical, durable guest house construction in Haridwar, Rishikesh, and Dehradun. Multi-room guest houses, pilgrim lodges, and boutique stays by Navya Construction.",
    h1: "Guest House Construction in Haridwar, Rishikesh & Dehradun",
    answerFirstQuestion: "How do you plan a guest house construction project?",
    answerFirstText:
      "A successful guest house build focuses on compact, comfortable room layouts, reliable bathroom waterproofing, easy-to-maintain flooring, and welcoming common reception areas.",
    intro:
      "Guest houses and lodges serve families, pilgrims, and corporate visitors across Haridwar, Rishikesh, and Dehradun. Navya Construction builds multi-room guest houses that balance space efficiency, structural strength, and low-maintenance finishes.",
    heroImage: "/images/projects/resort-daytime-courtyard-view.jpg",
    heroImageAlt: "Multi-room guest house block with lawn and stone pavers",
    scopeOfWork: [
      "Plot layout optimization for maximum comfortable guest rooms",
      "RCC structure, masonry, plastering, and damp-proof treatments",
      "Attached bathroom plumbing, tiling, and waterproofing",
      "Reception desk area, common dining/waiting lounge, and staircase access",
    ],
    considerations: [
      "Sound insulation between adjacent guest rooms improves guest reviews.",
      "Durable wall paints and anti-skid bathroom tiles keep maintenance predictable.",
    ],
    benefits: [
      "Efficient room layouts tailored to standard residential-sized or commercial plots",
      "Clean, welcoming exterior elevations that stand out on booking platforms",
    ],
    faqs: [
      {
        question: "Can a residential plot be developed into a guest house?",
        answer:
          "Permissibility depends on local municipal and development authority zoning rules. Once your approvals are in place, Navya Construction handles complete civil and finishing execution.",
      },
    ],
    relatedServiceSlugs: [
      "homestay-construction",
      "hotel-construction",
      "resort-construction",
      "building-construction",
    ],
    featuredLocationSlugs: [
      "hotel-construction-in-haridwar",
      "resort-construction-in-rishikesh",
      "construction-company-in-haridwar",
    ],
  },
  {
    slug: "homestay-construction",
    name: "Homestay Construction",
    category: "Hospitality & Resort",
    seoTitle: "Homestay Construction in Rishikesh & Dehradun | Navya Construction",
    metaDescription:
      "Custom homestay and boutique BnB construction in Rishikesh, Dehradun, and Haridwar. Warm architectural character and durable civil work by Navya Construction.",
    h1: "Homestay Construction in Uttarakhand",
    answerFirstQuestion: "What makes homestay construction different from standard house construction?",
    answerFirstText:
      "Homestay construction blends residential warmth with hospitality-ready features such as independent guest entries, en-suite bathrooms, scenic balconies, and shared dining/terrace spaces.",
    intro:
      "With travellers increasingly seeking authentic local stays in Dehradun, Rishikesh, and Haridwar, well-planned homestays offer strong long-term value. Navya Construction builds charming, structurally sound homestays with inviting balconies, pitched roofs, and comfortable guest suites.",
    heroImage: "/images/projects/resort-two-story-facade.jpg",
    heroImageAlt: "Two-story boutique homestay and resort wing with pitched gables",
    scopeOfWork: [
      "Owner residence + independent guest suite zoning",
      "En-suite bathrooms, balcony sit-outs, and terrace lounges",
      "Pitched or flat roofing with thermal and waterproofing layers",
      "Courtyard paving, garden boundary walls, and parking bays",
    ],
    considerations: [
      "Privacy between family living quarters and guest rooms is key.",
      "Scenic window placement and balcony railings enhance guest experience.",
    ],
    benefits: [
      "Flexible layouts ranging from 3-bedroom homestays to 10-room boutique stays",
      "Blends residential comfort with hospitality durability",
    ],
    faqs: [
      {
        question: "Do you construct homestays on hillside or semi-rural plots near Dehradun and Rishikesh?",
        answer:
          "Yes, we assess road access, slope stability, and utility connections on-site before preparing a tailored construction plan.",
      },
    ],
    relatedServiceSlugs: [
      "guest-house-construction",
      "villa-construction",
      "residential-construction",
      "resort-construction",
    ],
    featuredLocationSlugs: [
      "resort-construction-in-rishikesh",
      "residential-construction-in-dehradun",
      "villa-construction-in-dehradun",
    ],
  },
  {
    slug: "residential-construction",
    name: "Residential Construction",
    category: "Residential",
    seoTitle: "Residential Construction Company in Haridwar, Rishikesh & Dehradun",
    metaDescription:
      "Trusted residential construction in Haridwar, Rishikesh, and Dehradun. Navya Construction builds custom homes, duplexes, villas, and multi-floor residences.",
    h1: "Residential Construction in Haridwar, Rishikesh & Dehradun",
    answerFirstQuestion: "Which construction company offers residential construction in Dehradun, Haridwar, and Rishikesh?",
    answerFirstText:
      "Navya Construction provides complete residential construction across Haridwar, Rishikesh, and Dehradun, covering foundation work, RCC framing, brickwork, plumbing, electrical, and interior/exterior finishing.",
    intro:
      "Building a family home is a major milestone. Navya Construction delivers dependable residential construction in Haridwar, Rishikesh, and Dehradun with clear material specifications, disciplined site supervision, and clean architectural execution—whether you are building a compact single-story home or a multi-floor residence.",
    heroImage: "/images/services/residential-villa-construction.jpg",
    heroImageAlt: "Modern residential home and villa architecture in Uttarakhand",
    scopeOfWork: [
      "Site excavation, foundation footing, and plinth beam construction",
      "Earthquake-conscious RCC column, beam, and slab execution",
      "Brick/AAC block masonry, internal/external plastering, and waterproofing",
      "Concealed electrical, plumbing, sanitary, and rainwater harvesting piping",
      "Flooring, kitchen granite/tiling, door-window joinery, and exterior painting",
    ],
    considerations: [
      "Uttarakhand falls in an active seismic zone, making proper steel reinforcement and concrete curing essential.",
      "Damp-proof courses at plinth level and terrace waterproofing protect against seasonal rains.",
      "Orientation for natural daylight and cross-ventilation lowers year-round energy needs.",
    ],
    benefits: [
      "Transparent stage-wise construction planning and regular site updates",
      "Option for labour-only civil work or complete turnkey material-plus-labour execution",
      "Direct coordination with Nawab Ansari without middlemen layers",
    ],
    faqs: [
      {
        question: "Do you build homes with material or only labour contract?",
        answer:
          "We discuss both turnkey (material + labour) and civil labour-contract models during the initial quotation stage so you can choose what suits your project best.",
      },
      {
        question: "Can you start construction if I already have architectural drawings?",
        answer:
          "Yes, we work seamlessly with your architect's floor plans and structural drawings, or help coordinate basic planning requirements before starting.",
      },
    ],
    relatedServiceSlugs: [
      "home-construction",
      "villa-construction",
      "bungalow-construction",
      "turnkey-construction",
    ],
    featuredLocationSlugs: [
      "residential-construction-in-dehradun",
      "residential-construction-in-haridwar",
      "residential-construction-in-rishikesh",
    ],
  },
  {
    slug: "home-construction",
    name: "Home Construction",
    category: "Residential",
    seoTitle: "Home Construction Contractor in Uttarakhand | Navya Construction",
    metaDescription:
      "End-to-end home construction in Haridwar, Rishikesh, and Dehradun. Custom family homes built with quality civil work and clean finishes by Navya Construction.",
    h1: "Custom Home Construction in Uttarakhand",
    answerFirstQuestion: "What is included in custom home construction?",
    answerFirstText:
      "Custom home construction includes site preparation, foundation and RCC structure, masonry, plumbing and electrical rough-in, waterproofing, flooring, joinery, and final painting.",
    intro:
      "Every family has unique space, privacy, and lifestyle needs. Navya Construction builds custom homes across Haridwar, Rishikesh, and Dehradun—translating your floor plan into a solid, comfortable, and enduring residence.",
    heroImage: "/images/services/residential-villa-construction.jpg",
    heroImageAlt: "Custom family home exterior in Uttarakhand",
    scopeOfWork: [
      "Custom floor-plan execution for 1BHK to 5BHK+ independent houses",
      "Structural RCC framing, staircase, and rooftop mumty construction",
      "Kitchen, bathroom, and utility room civil and tiling works",
      "Boundary wall, gate pillars, and driveway paving",
    ],
    considerations: [
      "Proper curing of concrete slabs and plaster prevents hairline cracking.",
      "Planning future vertical expansion during foundation design saves cost later.",
    ],
    benefits: [
      "Personalized attention to family room sizes, storage, and natural light",
      "Clear stage-wise billing aligned with actual construction milestones",
    ],
    faqs: [
      {
        question: "Do you handle small residential plots as well as large plots?",
        answer:
          "Yes, we undertake home construction on standard city plots in Haridwar, Rishikesh, and Dehradun as well as larger suburban plots.",
      },
    ],
    relatedServiceSlugs: [
      "residential-construction",
      "house-building-contractor",
      "villa-construction",
      "residential-renovation",
    ],
    featuredLocationSlugs: [
      "residential-construction-in-haridwar",
      "residential-construction-in-dehradun",
      "construction-company-in-haridwar",
    ],
  },
  {
    slug: "villa-construction",
    name: "Villa Construction",
    category: "Residential",
    seoTitle: "Luxury Villa Construction in Dehradun, Rishikesh & Haridwar",
    metaDescription:
      "Bespoke villa construction in Dehradun, Rishikesh, and Haridwar. Contemporary elevations, landscaped lawns, and quality civil engineering by Navya Construction.",
    h1: "Villa Construction in Dehradun, Rishikesh & Haridwar",
    answerFirstQuestion: "What defines quality villa construction in Uttarakhand?",
    answerFirstText:
      "Quality villa construction combines a strong seismic-resistant RCC structure with architectural elevations, double-height or open-plan living spaces, landscaped setbacks, and durable stone/wood exterior finishes.",
    intro:
      "Dehradun's Rajpur corridor, Rishikesh's tranquil outskirts, and Haridwar's emerging residential enclaves are ideal for custom villas. Navya Construction builds spacious, architecturally refined villas featuring landscaped gardens, wide balconies, and enduring structural craftsmanship.",
    heroImage: "/images/services/residential-villa-construction.jpg",
    heroImageAlt: "Modern luxury villa with stone cladding and landscaped driveway in Dehradun",
    scopeOfWork: [
      "Independent duplex and triplex villa structures",
      "Double-height living areas, wide balconies, and pergola terraces",
      "Stone cladding, textured exterior finishes, and architectural lighting",
      "Landscaped garden lawns, boundary walls, and covered car porches",
    ],
    considerations: [
      "Cantilevered balconies and large window spans require accurate structural steel detailing.",
      "Exterior cladding and weatherproof coatings preserve aesthetics in foothill climates.",
    ],
    benefits: [
      "High-aesthetic execution aligned with contemporary Indian architectural designs",
      "Single team managing villa structure, boundary, driveway, and courtyard",
    ],
    faqs: [
      {
        question: "Can you build holiday villas or second homes near Rishikesh and Dehradun?",
        answer:
          "Yes, we construct primary residences as well as weekend/holiday villas in Rishikesh and Dehradun with regular photo/video progress updates for outstation owners.",
      },
    ],
    relatedServiceSlugs: [
      "bungalow-construction",
      "residential-construction",
      "luxury-resort-construction",
      "turnkey-construction",
    ],
    featuredLocationSlugs: [
      "villa-construction-in-dehradun",
      "villa-construction-in-rishikesh",
      "villa-construction-in-haridwar",
    ],
  },
  {
    slug: "bungalow-construction",
    name: "Bungalow Construction",
    category: "Residential",
    seoTitle: "Bungalow Construction in Uttarakhand | Navya Construction",
    metaDescription:
      "Spacious bungalow construction in Haridwar, Rishikesh, and Dehradun. Single-story and G+1 bungalows with verandas and gardens by Navya Construction.",
    h1: "Bungalow Construction in Haridwar, Rishikesh & Dehradun",
    answerFirstQuestion: "Why choose bungalow construction for larger residential plots?",
    answerFirstText:
      "Bungalow construction offers generous ground-level living, wide verandas, easy accessibility for elders, and seamless integration with surrounding lawns and driveways.",
    intro:
      "For families with wider plots in Dehradun, Haridwar, or Rishikesh, a well-proportioned bungalow provides timeless comfort and privacy. Navya Construction executes classic and contemporary bungalows with spacious room grids, pitched or flat roofs, and inviting outdoor verandas.",
    heroImage: "/images/services/residential-villa-construction.jpg",
    heroImageAlt: "Spacious bungalow exterior with garden and stone driveway",
    scopeOfWork: [
      "Wide-span ground-floor or G+1 bungalow layouts",
      "Covered sit-out verandas, porches, and courtyard connections",
      "Pitched gable or slab roofing with thermal insulation",
      "Perimeter compound walls, lawn grading, and paved walkways",
    ],
    considerations: [
      "Larger roof footprints demand careful rainwater guttering and slope planning.",
      "Plinth elevation above road level protects against waterlogging.",
    ],
    benefits: [
      "Comfortable single-level or low-rise living tailored for multi-generational families",
      "Durable masonry and roofing suited to Uttarakhand's seasonal weather",
    ],
    faqs: [
      {
        question: "Do you build bungalows with sloped/pitched roofs?",
        answer:
          "Yes, we fabricate steel roof trusses as well as pitched RCC slabs for classic hill-style bungalow elevations.",
      },
    ],
    relatedServiceSlugs: [
      "villa-construction",
      "residential-construction",
      "home-construction",
      "civil-construction",
    ],
    featuredLocationSlugs: [
      "residential-construction-in-dehradun",
      "villa-construction-in-dehradun",
      "construction-company-in-haridwar",
    ],
  },
  {
    slug: "apartment-construction",
    name: "Apartment Construction",
    category: "Residential",
    seoTitle: "Apartment & Builder Floor Construction in Uttarakhand | Navya Construction",
    metaDescription:
      "Multi-unit apartment and builder-floor construction in Haridwar, Rishikesh, and Dehradun. Reliable RCC structural execution by Navya Construction.",
    h1: "Apartment & Multi-Unit Residential Construction",
    answerFirstQuestion: "What is required for multi-unit apartment construction?",
    answerFirstText:
      "Apartment construction requires engineered RCC column-beam framing, stilt parking, vertical plumbing/electrical shafts, staircase and lift cores, and uniform finishing across all dwelling units.",
    intro:
      "Whether developing a 3-to-4 floor builder-floor building or a multi-unit residential apartment block in Haridwar, Dehradun, or Rishikesh, Navya Construction delivers disciplined structural work and consistent multi-unit finishing.",
    heroImage: "/images/projects/resort-steel-roof-truss-framing.jpg",
    heroImageAlt: "Multi-unit building structural framing and balcony railings",
    scopeOfWork: [
      "Stilt parking + multi-floor RCC framed residential blocks",
      "Central staircase and lift shaft civil execution",
      "Vertical plumbing risers, electrical meter rooms, and water tank banks",
      "Standardized flooring, kitchen, and bathroom finishes across units",
    ],
    considerations: [
      "Acoustic isolation and proper shaft access simplify long-term building maintenance.",
      "Load-bearing capacity and column grid alignment must strictly follow structural drawings.",
    ],
    benefits: [
      "Consistent quality across every floor and apartment unit",
      "Organized site scheduling for steel, concrete pours, and finishing trades",
    ],
    faqs: [
      {
        question: "Do you undertake G+2 and G+3 builder-floor projects?",
        answer:
          "Yes, we construct stilt-plus-multi-floor residential buildings in Haridwar, Dehradun, and Rishikesh in accordance with approved plans.",
      },
    ],
    relatedServiceSlugs: [
      "residential-construction",
      "building-construction",
      "commercial-construction",
      "civil-construction",
    ],
    featuredLocationSlugs: [
      "construction-company-in-dehradun",
      "construction-company-in-haridwar",
      "residential-construction-in-haridwar",
    ],
  },
  {
    slug: "house-building-contractor",
    name: "House Building Contractor",
    category: "Residential",
    seoTitle: "House Building Contractor in Haridwar, Rishikesh & Dehradun",
    metaDescription:
      "Reliable house building contractor in Haridwar, Rishikesh, and Dehradun. Complete civil work, masonry, and finishing by Navya Construction.",
    h1: "House Building Contractor in Uttarakhand",
    answerFirstQuestion: "How do I choose a reliable house building contractor?",
    answerFirstText:
      "Choose a house building contractor who provides a clear written scope of work, visits your plot before quoting, uses transparent material specifications, and communicates directly throughout construction.",
    intro:
      "Finding a dependable house building contractor in Haridwar, Rishikesh, or Dehradun means working with a team that respects your budget, keeps the site organized, and delivers sound structural work. Navya Construction brings direct accountability under Nawab Ansari.",
    heroImage: "/images/services/residential-villa-construction.jpg",
    heroImageAlt: "Completed residential house exterior in Uttarakhand",
    scopeOfWork: [
      "Complete house construction from layout marking to final handover",
      "Labour-rate civil contracting or full material-inclusive contracting",
      "Boundary wall, septic/drainage, and terrace waterproofing works",
      "Coordination of masonry, carpentry, plumbing, electrical, and painting",
    ],
    considerations: [
      "Always finalize material brands and stage-wise payment terms in writing before starting.",
      "Regular site visits or photo updates keep expectations aligned.",
    ],
    benefits: [
      "Direct contact with Nawab Ansari (+91 88648 49626)",
      "Familiarity with local material suppliers across Haridwar, Rishikesh, and Dehradun",
    ],
    faqs: [
      {
        question: "Can I hire Navya Construction for civil structure only?",
        answer:
          "Yes, we undertake both structure-only (grey structure) contracts and complete finished house contracts.",
      },
    ],
    relatedServiceSlugs: [
      "home-construction",
      "residential-construction",
      "turnkey-construction",
      "civil-work",
    ],
    featuredLocationSlugs: [
      "construction-company-in-haridwar",
      "construction-company-in-dehradun",
      "construction-company-in-rishikesh",
    ],
  },
  {
    slug: "turnkey-construction",
    name: "Turnkey Construction",
    category: "Residential",
    seoTitle: "Turnkey Construction Services in Uttarakhand | Navya Construction",
    metaDescription:
      "Hassle-free turnkey construction in Haridwar, Rishikesh, and Dehradun for homes, resorts, hotels, and commercial buildings by Navya Construction.",
    h1: "Turnkey Construction in Haridwar, Rishikesh & Dehradun",
    answerFirstQuestion: "What is turnkey construction?",
    answerFirstText:
      "Turnkey construction is a single-contract delivery model where the contractor manages materials, labour, civil work, MEP services, and finishing until the building is ready for occupancy.",
    intro:
      "Managing multiple independent vendors for steel, cement, plumbing, electrical, and finishing can be overwhelming—especially if you live outside Uttarakhand. Navya Construction offers turnkey construction for residential, hospitality, and commercial projects with one accountable point of contact.",
    heroImage: "/images/projects/resort-pool-courtyard-uttarakhand.jpg",
    heroImageAlt: "Completed turnkey resort building and courtyard in Uttarakhand",
    scopeOfWork: [
      "End-to-end procurement of construction materials and skilled trades",
      "Civil foundation, RCC structure, and masonry execution",
      "Complete plumbing, electrical, tiling, joinery, and painting",
      "Exterior elevation, boundary wall, and courtyard completion",
    ],
    considerations: [
      "Detailed specification schedules ensure clarity on cement, steel, tiles, and fittings.",
      "Single-point responsibility minimizes coordination delays between trades.",
    ],
    benefits: [
      "Ideal for outstation property owners building in Rishikesh, Haridwar, or Dehradun",
      "Predictable stage-wise execution with one accountable contractor",
    ],
    faqs: [
      {
        question: "Is turnkey construction available for resorts and hotels as well as homes?",
        answer:
          "Yes, we offer turnkey execution for residential homes, villas, resorts, hotels, and commercial buildings.",
      },
    ],
    relatedServiceSlugs: [
      "residential-construction",
      "resort-construction",
      "commercial-construction",
      "building-construction",
    ],
    featuredLocationSlugs: [
      "construction-company-in-dehradun",
      "resort-construction-in-rishikesh",
      "construction-company-in-haridwar",
    ],
  },
  {
    slug: "commercial-construction",
    name: "Commercial Construction",
    category: "Commercial",
    seoTitle: "Commercial Construction Company in Haridwar, Rishikesh & Dehradun",
    metaDescription:
      "Commercial building, office, showroom, and retail construction in Haridwar, Rishikesh, and Dehradun by Navya Construction.",
    h1: "Commercial Construction in Haridwar, Rishikesh & Dehradun",
    answerFirstQuestion: "Where can I find a commercial construction contractor in Haridwar, Rishikesh, or Dehradun?",
    answerFirstText:
      "Navya Construction serves Haridwar, Rishikesh, and Dehradun as a commercial construction contractor for office buildings, retail complexes, showrooms, clinics, and mixed-use commercial spaces.",
    intro:
      "Commercial properties demand wide-span structural efficiency, high-traffic durability, and clean street-facing elevations. Navya Construction builds commercial complexes, showrooms, offices, and mixed-use buildings across Haridwar, Rishikesh, and Dehradun.",
    heroImage: "/images/projects/resort-two-story-facade.jpg",
    heroImageAlt: "Multi-bay commercial and hospitality building elevation",
    scopeOfWork: [
      "RCC framed commercial structures with wide column-free floor plates",
      "Ground-floor retail showrooms, shutters, and glazed storefront openings",
      "Upper-floor office suites, clinics, or commercial rental bays",
      "Staircases, lift cores, common washroom blocks, and parking aprons",
    ],
    considerations: [
      "Floor load capacity, ceiling height, and electrical load planning differ from residential builds.",
      "Accessible parking and clear entry/exit frontage boost tenant appeal.",
    ],
    benefits: [
      "Durable finishes designed for daily commercial footfall",
      "Flexible floor plates adaptable to retail, office, or clinic tenants",
    ],
    faqs: [
      {
        question: "What types of commercial buildings do you construct?",
        answer:
          "We construct retail shops, showrooms, office buildings, commercial plazas, clinics, and mixed-use buildings across Haridwar, Rishikesh, and Dehradun.",
      },
    ],
    relatedServiceSlugs: [
      "commercial-building-construction",
      "office-building-construction",
      "retail-building-construction",
      "commercial-renovation",
    ],
    featuredLocationSlugs: [
      "commercial-construction-in-haridwar",
      "commercial-construction-in-dehradun",
      "commercial-construction-in-rishikesh",
    ],
  },
  {
    slug: "commercial-building-construction",
    name: "Commercial Building Construction",
    category: "Commercial",
    seoTitle: "Commercial Building Construction in Uttarakhand | Navya Construction",
    metaDescription:
      "Multi-story commercial building construction in Haridwar, Rishikesh, and Dehradun. Structural RCC, facade work, and MEP coordination by Navya Construction.",
    h1: "Commercial Building Construction in Uttarakhand",
    answerFirstQuestion: "What goes into multi-story commercial building construction?",
    answerFirstText:
      "Commercial building construction involves heavy-duty RCC framing, vertical circulation cores, high-capacity electrical and plumbing risers, parking provisions, and modern facade treatments.",
    intro:
      "From highway-facing commercial blocks in Haridwar to urban commercial buildings in Dehradun and Rishikesh, Navya Construction executes multi-story commercial structures built for long-term asset value and tenant adaptability.",
    heroImage: "/images/projects/resort-steel-roof-truss-framing.jpg",
    heroImageAlt: "Multi-bay commercial building structural framing",
    scopeOfWork: [
      "Reinforced concrete foundation and multi-floor framing",
      "Commercial facade elevation, plastering, and glazing preparation",
      "Common corridors, restrooms, and utility shafts",
      "External paving, ramp access, and drainage works",
    ],
    considerations: [
      "Structural design must account for higher commercial live loads and partition flexibility.",
      "Proper waterproofing on flat commercial roofs protects top-floor tenants.",
    ],
    benefits: [
      "Clean, modern elevations suitable for corporate, medical, or retail tenants",
      "Disciplined civil work and material quality",
    ],
    faqs: [
      {
        question: "Can you build a commercial-plus-residential mixed-use building?",
        answer:
          "Yes, ground-floor shops/showrooms with upper-floor offices or residences are a common format we execute.",
      },
    ],
    relatedServiceSlugs: [
      "commercial-construction",
      "office-building-construction",
      "retail-building-construction",
      "building-construction",
    ],
    featuredLocationSlugs: [
      "commercial-construction-in-haridwar",
      "commercial-construction-in-dehradun",
      "construction-company-in-dehradun",
    ],
  },
  {
    slug: "office-building-construction",
    name: "Office Building Construction",
    category: "Commercial",
    seoTitle: "Office Building Construction in Dehradun & Haridwar | Navya Construction",
    metaDescription:
      "Purpose-built office building construction in Dehradun, Haridwar, and Rishikesh. Clean workspaces, structural reliability, and modern facades.",
    h1: "Office Building Construction in Uttarakhand",
    answerFirstQuestion: "What matters most in office building construction?",
    answerFirstText:
      "Office buildings require open-plan structural grids, abundant daylight, reliable electrical and networking conduit layouts, washroom cores, and professional exterior facades.",
    intro:
      "Growing businesses, institutions, and professional practices in Dehradun and Haridwar need functional, presentable office spaces. Navya Construction constructs independent office buildings and corporate annexes tailored to modern workplace layouts.",
    heroImage: "/images/projects/resort-two-story-facade.jpg",
    heroImageAlt: "Two-story office and commercial building elevation",
    scopeOfWork: [
      "Open-span RCC office floor plates for flexible workstation partitioning",
      "Conduit planning for power, server/networking, and HVAC drainage",
      "Executive cabins, conference room partitions, and pantry/washroom blocks",
      "Professional facade finishing, entrance lobbies, and parking aprons",
    ],
    considerations: [
      "Acoustic control and daylighting improve workplace productivity.",
      "Dedicated electrical distribution boards per floor simplify tenant metering.",
    ],
    benefits: [
      "Functional layouts ready for modern IT, consulting, or administrative offices",
      "Reliable civil execution in Dehradun, Haridwar, and Rishikesh",
    ],
    faqs: [
      {
        question: "Do you handle both shell-and-core and finished office buildings?",
        answer:
          "Yes, we can deliver either a warm-shell commercial building or a fully finished office ready for furniture.",
      },
    ],
    relatedServiceSlugs: [
      "commercial-construction",
      "commercial-building-construction",
      "commercial-renovation",
      "turnkey-construction",
    ],
    featuredLocationSlugs: [
      "commercial-construction-in-dehradun",
      "commercial-construction-in-haridwar",
      "construction-company-in-dehradun",
    ],
  },
  {
    slug: "retail-building-construction",
    name: "Retail Building Construction",
    category: "Commercial",
    seoTitle: "Retail Building & Showroom Construction in Uttarakhand | Navya Construction",
    metaDescription:
      "Retail shop, showroom, and market complex construction in Haridwar, Rishikesh, and Dehradun by Navya Construction.",
    h1: "Retail Building & Showroom Construction",
    answerFirstQuestion: "What are the key priorities in retail building construction?",
    answerFirstText:
      "Retail construction prioritizes high-visibility street frontage, wide shutter or glass openings, generous ceiling heights, durable heavy-duty flooring, and convenient customer access.",
    intro:
      "Whether building a single-brand showroom or a multi-shop retail complex in Haridwar, Rishikesh, or Dehradun, Navya Construction executes retail spaces designed for visibility, structural strength, and smooth customer flow.",
    heroImage: "/images/projects/resort-wing-lawn-walkway.jpg",
    heroImageAlt: "Multi-bay retail and commercial frontage",
    scopeOfWork: [
      "Multi-shop retail bays with wide frontages and rolling shutter provisions",
      "High-ceiling showroom floor plates and mezzanine options",
      "Customer walkways, step-free ramp access, and frontage paving",
      "Signage fascia bands and exterior facade lighting",
    ],
    considerations: [
      "Heavy-duty vitrified or stone flooring withstands constant customer foot traffic.",
      "Clear frontage setback and signage zones enhance street visibility.",
    ],
    benefits: [
      "Practical bay widths and structural spans for retail leasing",
      "Fast, organized civil execution across Uttarakhand's commercial corridors",
    ],
    faqs: [
      {
        question: "Can you build a ground-floor showroom with guest rooms or offices above?",
        answer:
          "Yes, mixed-use retail-plus-office or retail-plus-guest-house buildings are very common in Haridwar and Dehradun.",
      },
    ],
    relatedServiceSlugs: [
      "commercial-construction",
      "commercial-building-construction",
      "commercial-renovation",
      "building-construction",
    ],
    featuredLocationSlugs: [
      "commercial-construction-in-haridwar",
      "commercial-construction-in-rishikesh",
      "commercial-construction-in-dehradun",
    ],
  },
  {
    slug: "civil-construction",
    name: "Civil Construction",
    category: "Civil & Structural",
    seoTitle: "Civil Construction Contractor in Haridwar, Rishikesh & Dehradun",
    metaDescription:
      "All types of civil construction work in Haridwar, Rishikesh, and Dehradun. Foundations, RCC structures, retaining walls, masonry, and site development by Navya Construction.",
    h1: "Civil Construction in Haridwar, Rishikesh & Dehradun",
    answerFirstQuestion: "What does civil construction work include?",
    answerFirstText:
      "Civil construction includes site preparation, excavation, foundation footings, RCC columns and slabs, retaining walls, brickwork, plastering, waterproofing, drainage, and boundary walls.",
    intro:
      "Every lasting building depends on disciplined civil construction. Navya Construction executes all types of civil work across Haridwar, Rishikesh, and Dehradun—from plot development and retaining walls to complete RCC superstructures for homes, resorts, hotels, and commercial buildings.",
    heroImage: "/images/projects/resort-steel-roof-truss-framing.jpg",
    heroImageAlt: "Civil construction site with steel roof trusses and masonry walls",
    scopeOfWork: [
      "Excavation, PCC bed, isolated/raft foundations, and plinth beams",
      "RCC columns, beams, staircases, and slab casting",
      "Retaining walls, boundary walls, and site levelling",
      "Brickwork, AAC block masonry, plastering, and damp-proofing",
      "Stormwater drains, septic/soak pit civil tanks, and paved walkways",
    ],
    considerations: [
      "Proper concrete mix ratios, vibration, and curing schedules are non-negotiable for structural strength.",
      "Foothill sites near Rishikesh and Dehradun often require careful slope drainage and retaining walls.",
    ],
    benefits: [
      "Experienced civil supervision across residential, hospitality, and commercial sites",
      "Available for standalone civil packages as well as complete building projects",
    ],
    faqs: [
      {
        question: "Do you take standalone civil work contracts like boundary walls, retaining walls, or RCC framing?",
        answer:
          "Yes, we undertake both complete building projects and dedicated civil work packages in Haridwar, Rishikesh, and Dehradun.",
      },
    ],
    relatedServiceSlugs: [
      "civil-work",
      "building-construction",
      "structural-repair",
      "resort-construction",
    ],
    featuredLocationSlugs: [
      "civil-contractor-in-haridwar",
      "civil-contractor-in-rishikesh",
      "civil-contractor-in-dehradun",
    ],
  },
  {
    slug: "civil-work",
    name: "All Types of Civil Work",
    category: "Civil & Structural",
    seoTitle: "Civil Work Contractor in Haridwar, Rishikesh & Dehradun | Navya Construction",
    metaDescription:
      "Dependable civil work contractor for RCC, masonry, plastering, waterproofing, paving, and site development in Uttarakhand.",
    h1: "All Types of Civil Work in Uttarakhand",
    answerFirstQuestion: "What civil works does Navya Construction execute?",
    answerFirstText:
      "Navya Construction executes foundation work, RCC framing, brickwork, plastering, stone paving, swimming pool civil tanks, boundary walls, and structural repairs across Haridwar, Rishikesh, and Dehradun.",
    intro:
      "As highlighted in our core service offerings, Navya Construction handles all types of civil work for property owners, resort developers, and commercial establishments. Whether you need a new structure's grey work or site-level civil infrastructure, our team delivers clean, reliable execution.",
    heroImage: "/images/projects/resort-steel-roof-truss-framing.jpg",
    heroImageAlt: "Civil framing, balcony railings, and masonry execution",
    scopeOfWork: [
      "Grey structure (foundation to roof slab) civil contracting",
      "Compound walls, gate pillars, and security cabins",
      "Courtyard stone paving, interlocking tiles, and drainage channels",
      "Waterproofing, screed concreting, and terrace treatments",
    ],
    considerations: [
      "Level accuracy, plumb alignment, and curing discipline prevent downstream finishing defects.",
    ],
    benefits: [
      "Flexible civil contracting for projects of varied scales",
      "Direct site coordination in Haridwar, Rishikesh, and Dehradun",
    ],
    faqs: [
      {
        question: "Can I book a site visit for civil work estimation?",
        answer:
          "Yes, call +91 88648 49626 to schedule a site assessment in Haridwar, Rishikesh, or Dehradun.",
      },
    ],
    relatedServiceSlugs: [
      "civil-construction",
      "building-construction",
      "structural-repair",
      "building-renovation",
    ],
    featuredLocationSlugs: [
      "civil-contractor-in-haridwar",
      "civil-contractor-in-rishikesh",
      "civil-contractor-in-dehradun",
    ],
  },
  {
    slug: "building-construction",
    name: "Building Construction",
    category: "Civil & Structural",
    seoTitle: "Building Construction Company in Uttarakhand | Navya Construction",
    metaDescription:
      "Complete building construction services for residential, commercial, and hospitality buildings in Haridwar, Rishikesh, and Dehradun.",
    h1: "Building Construction in Haridwar, Rishikesh & Dehradun",
    answerFirstQuestion: "What does complete building construction cover?",
    answerFirstText:
      "Complete building construction covers every phase from layout marking and foundation work to RCC superstructure, masonry, MEP services, and exterior/interior finishing.",
    intro:
      "Navya Construction delivers complete building construction across residential, commercial, and hospitality sectors in Uttarakhand. Our structured workflow takes your project from initial site assessment and planning through disciplined construction execution and handover.",
    heroImage: "/images/projects/resort-pool-courtyard-uttarakhand.jpg",
    heroImageAlt: "Completed multi-story building with courtyard and landscaping",
    scopeOfWork: [
      "Substructure and superstructure RCC construction",
      "Masonry, plastering, waterproofing, and thermal roof treatments",
      "Plumbing, sanitary, electrical, and exterior facade finishing",
      "Site paving, boundary walls, and utility readiness",
    ],
    considerations: [
      "Coordinating architectural, structural, and MEP drawings early avoids site rework.",
    ],
    benefits: [
      "Single experienced contractor for residential, hospitality, and commercial builds",
      "Clear stage-wise communication with Nawab Ansari",
    ],
    faqs: [
      {
        question: "Which areas in Uttarakhand do you cover for building construction?",
        answer:
          "Our primary service areas are Haridwar, Rishikesh, and Dehradun, along with confirmed nearby corridors in Uttarakhand.",
      },
    ],
    relatedServiceSlugs: [
      "turnkey-construction",
      "residential-construction",
      "commercial-construction",
      "resort-construction",
    ],
    featuredLocationSlugs: [
      "construction-company-in-haridwar",
      "construction-company-in-rishikesh",
      "construction-company-in-dehradun",
    ],
  },
  {
    slug: "structural-repair",
    name: "Structural Repair",
    category: "Renovation & Repair",
    seoTitle: "Structural Repair & Retrofitting in Uttarakhand | Navya Construction",
    metaDescription:
      "Structural repair, column/beam strengthening, damp-proofing, and crack rehabilitation in Haridwar, Rishikesh, and Dehradun by Navya Construction.",
    h1: "Structural Repair & Building Strengthening",
    answerFirstQuestion: "When does a building need structural repair?",
    answerFirstText:
      "A building needs structural repair when it shows spalling concrete, corroded reinforcement, persistent roof leakage affecting slabs, foundation settlement cracks, or load-bearing deterioration.",
    intro:
      "Older homes, hotels, and commercial buildings in Uttarakhand's humid and monsoon-prone climate can develop concrete spalling, steel corrosion, or dampness over time. Navya Construction executes targeted structural repairs and strengthening works following careful site inspection.",
    heroImage: "/images/projects/resort-steel-roof-truss-framing.jpg",
    heroImageAlt: "Structural framing and reinforcement repair work",
    scopeOfWork: [
      "Spalled concrete removal, reinforcement cleaning, and anti-corrosion treatment",
      "Polymer-modified mortar and micro-concrete structural patching",
      "Slab, terrace, and wet-area waterproofing rehabilitation",
      "Parapet, balcony, and staircase structural strengthening",
    ],
    considerations: [
      "Severe structural distress should always be evaluated by a qualified structural engineer before repair execution.",
      "Addressing the root cause of water seepage is critical before cosmetic plastering.",
    ],
    benefits: [
      "Extends the safe service life of existing residential and commercial properties",
      "Thorough surface preparation rather than temporary patch-ups",
    ],
    faqs: [
      {
        question: "Can you inspect dampness or concrete cracks before quoting?",
        answer:
          "Yes, we conduct an on-site inspection in Haridwar, Rishikesh, or Dehradun to assess visible damage and recommend the appropriate civil repair scope.",
      },
    ],
    relatedServiceSlugs: [
      "building-renovation",
      "civil-work",
      "residential-renovation",
      "hotel-renovation",
    ],
    featuredLocationSlugs: [
      "civil-contractor-in-haridwar",
      "civil-contractor-in-dehradun",
      "construction-company-in-haridwar",
    ],
  },
  {
    slug: "building-renovation",
    name: "Building Renovation",
    category: "Renovation & Repair",
    seoTitle: "Building Renovation & Repair in Haridwar, Rishikesh & Dehradun",
    metaDescription:
      "Complete building renovation, facade modernization, waterproofing, and interior/exterior remodeling in Uttarakhand by Navya Construction.",
    h1: "Building Renovation & Remodeling in Uttarakhand",
    answerFirstQuestion: "What does building renovation include?",
    answerFirstText:
      "Building renovation includes layout modifications, facade upgrades, flooring and bathroom remodeling, plumbing/electrical rewiring, waterproofing, and fresh interior/exterior finishes.",
    intro:
      "Renovating an existing structure lets you modernize aesthetics, improve functionality, and protect structural health without starting from scratch. Navya Construction executes residential, hospitality, and commercial building renovations across Haridwar, Rishikesh, and Dehradun.",
    heroImage: "/images/projects/resort-evening-led-elevation.jpg",
    heroImageAlt: "Modernized building exterior with architectural lighting",
    scopeOfWork: [
      "Interior partition modifications and room reconfiguration",
      "Exterior facade plastering, cladding, railings, and lighting upgrades",
      "Bathroom, kitchen, and flooring replacement",
      "Plumbing, electrical, and terrace waterproofing overhauls",
    ],
    considerations: [
      "Load-bearing walls and structural columns must never be altered without structural verification.",
      "Phased renovation planning minimizes disruption for occupied buildings.",
    ],
    benefits: [
      "Transforms aging properties into modern, market-ready spaces",
      "Combined civil, waterproofing, and finishing capability under one team",
    ],
    faqs: [
      {
        question: "Do you handle both partial repairs and full building renovations?",
        answer:
          "Yes, from targeted waterproofing and bathroom remodeling to complete exterior and interior building transformations.",
      },
    ],
    relatedServiceSlugs: [
      "hotel-renovation",
      "resort-renovation",
      "residential-renovation",
      "commercial-renovation",
    ],
    featuredLocationSlugs: [
      "construction-company-in-haridwar",
      "construction-company-in-dehradun",
      "construction-company-in-rishikesh",
    ],
  },
  {
    slug: "hotel-renovation",
    name: "Hotel Renovation",
    category: "Renovation & Repair",
    seoTitle: "Hotel Renovation Contractor in Haridwar, Rishikesh & Dehradun",
    metaDescription:
      "Hotel renovation, room remodeling, lobby upgrades, and facade modernization in Haridwar, Rishikesh, and Dehradun by Navya Construction.",
    h1: "Hotel Renovation in Haridwar, Rishikesh & Dehradun",
    answerFirstQuestion: "How can hotel renovation improve guest satisfaction and property value?",
    answerFirstText:
      "Targeted hotel renovation updates dated bathrooms, worn flooring, tired reception lobbies, and weathered facades—improving guest comfort, hygiene, and online booking appeal.",
    intro:
      "In competitive hospitality hubs like Haridwar, Rishikesh, and Dehradun, keeping guest rooms and common areas fresh is essential. Navya Construction executes phased hotel renovations that upgrade bathrooms, rooms, corridors, lobbies, and exterior elevations.",
    heroImage: "/images/projects/resort-two-story-facade.jpg",
    heroImageAlt: "Renovated two-story hospitality wing with clean facade and doors",
    scopeOfWork: [
      "Guest room flooring, wall finishes, doors, and wardrobe civil works",
      "Complete bathroom retiling, sanitary upgrades, and waterproofing",
      "Reception lobby, dining area, and corridor modernization",
      "Exterior facade repainting, balcony railings, and LED elevation lighting",
    ],
    considerations: [
      "Off-season scheduling or floor-by-floor phasing allows partial hotel operations to continue.",
      "Upgrading concealed plumbing during room renovation prevents future leakage.",
    ],
    benefits: [
      "Hospitality-focused renovation execution tailored to tourist seasons",
      "Clean finishing standards for guest-facing interiors and exteriors",
    ],
    faqs: [
      {
        question: "Can you renovate one floor of a hotel at a time?",
        answer:
          "Yes, we can plan floor-by-floor or wing-by-wing renovation schedules so disruption to active guests is minimized.",
      },
    ],
    relatedServiceSlugs: [
      "resort-renovation",
      "hotel-construction",
      "building-renovation",
      "structural-repair",
    ],
    featuredLocationSlugs: [
      "hotel-construction-in-haridwar",
      "hotel-construction-in-rishikesh",
      "hotel-construction-in-dehradun",
    ],
  },
  {
    slug: "resort-renovation",
    name: "Resort Renovation",
    category: "Renovation & Repair",
    seoTitle: "Resort Renovation & Upgrade Contractor in Uttarakhand | Navya Construction",
    metaDescription:
      "Resort renovation, cottage upgrades, pool deck repairs, and courtyard landscaping in Rishikesh, Haridwar, and Dehradun by Navya Construction.",
    h1: "Resort Renovation & Property Upgrades",
    answerFirstQuestion: "What does a resort renovation project typically cover?",
    answerFirstText:
      "Resort renovation typically covers cottage and room wing refurbishment, roof and balcony repairs, swimming pool retiling and waterproofing, pathway paving, and outdoor lighting upgrades.",
    intro:
      "Mountain weather, monsoons, and continuous guest use take a toll on outdoor resort properties. Navya Construction revitalizes resorts across Rishikesh, Haridwar, and Dehradun—restoring cottages, pools, lawns, walkways, and guest suites.",
    heroImage: "/images/projects/resort-pool-courtyard-uttarakhand.jpg",
    heroImageAlt: "Refurbished resort courtyard with swimming pool and stone walkways",
    scopeOfWork: [
      "Cottage and resort wing exterior plastering, roofing, and painting",
      "Swimming pool regrouting, waterproofing, and deck stone paving",
      "Outdoor dining patios, garden walkways, and boundary wall repairs",
      "Suite interior upgrades, bathroom remodeling, and balcony lighting",
    ],
    considerations: [
      "Monsoon-damaged pathways and roof trusses should be inspected before peak season.",
    ],
    benefits: [
      "Specialized understanding of outdoor resort infrastructure and pool/lawn civil work",
      "Enhances guest visual appeal across both day and evening settings",
    ],
    faqs: [
      {
        question: "Do you also add new room wings or pools to existing resorts?",
        answer:
          "Yes, we handle both renovation of existing blocks and new wing or swimming pool additions.",
      },
    ],
    relatedServiceSlugs: [
      "resort-construction",
      "hotel-renovation",
      "building-renovation",
      "luxury-resort-construction",
    ],
    featuredLocationSlugs: [
      "resort-construction-in-rishikesh",
      "resort-construction-in-haridwar",
      "resort-construction-in-dehradun",
    ],
  },
  {
    slug: "residential-renovation",
    name: "Residential Renovation",
    category: "Renovation & Repair",
    seoTitle: "Home & Residential Renovation in Haridwar, Rishikesh & Dehradun",
    metaDescription:
      "Home renovation, kitchen and bathroom remodeling, room additions, and waterproofing in Haridwar, Rishikesh, and Dehradun by Navya Construction.",
    h1: "Residential & Home Renovation in Uttarakhand",
    answerFirstQuestion: "What home renovation services does Navya Construction offer?",
    answerFirstText:
      "We offer kitchen and bathroom remodeling, flooring replacement, terrace waterproofing, exterior elevation upgrades, damp-proofing, and additional room or floor construction.",
    intro:
      "Whether updating an ancestral family house in Haridwar or modernizing a residence in Dehradun or Rishikesh, Navya Construction executes clean, respectful residential renovations that improve comfort and protect your home's structure.",
    heroImage: "/images/services/residential-villa-construction.jpg",
    heroImageAlt: "Renovated modern residential home exterior",
    scopeOfWork: [
      "Modular-ready kitchen civil work, countertops, and backsplash tiling",
      "Bathroom remodeling, concealed plumbing updates, and waterproofing",
      "Flooring replacement, plaster repair, and interior/exterior painting",
      "Additional room extensions, boundary walls, and terrace shade structures",
    ],
    considerations: [
      "Checking existing plumbing lines before laying new tiles prevents hidden leaks.",
    ],
    benefits: [
      "Clean site habits suitable for residential neighbourhoods",
      "Transparent scope and material clarity before work begins",
    ],
    faqs: [
      {
        question: "Can you add an extra floor to an existing house?",
        answer:
          "We can add floors after the existing structure's foundation and column capacity are verified for the additional load.",
      },
    ],
    relatedServiceSlugs: [
      "building-renovation",
      "structural-repair",
      "home-construction",
      "residential-construction",
    ],
    featuredLocationSlugs: [
      "residential-construction-in-haridwar",
      "residential-construction-in-dehradun",
      "residential-construction-in-rishikesh",
    ],
  },
  {
    slug: "commercial-renovation",
    name: "Commercial Renovation",
    category: "Renovation & Repair",
    seoTitle: "Commercial Renovation Contractor in Uttarakhand | Navya Construction",
    metaDescription:
      "Office, showroom, and retail renovation in Haridwar, Rishikesh, and Dehradun. Facade upgrades, layout remodeling, and civil works by Navya Construction.",
    h1: "Commercial & Retail Renovation in Uttarakhand",
    answerFirstQuestion: "How does commercial renovation help business properties?",
    answerFirstText:
      "Commercial renovation modernizes shopfronts, reconfigures office layouts, upgrades electrical/plumbing infrastructure, and refreshes interiors to attract higher-quality tenants and customers.",
    intro:
      "From showroom facade makeovers in Haridwar to office interior civil remodeling in Dehradun and Rishikesh, Navya Construction delivers commercial renovations engineered for minimal downtime and durable daily performance.",
    heroImage: "/images/projects/resort-daytime-courtyard-view.jpg",
    heroImageAlt: "Refreshed commercial and hospitality exterior",
    scopeOfWork: [
      "Retail shopfront widening, shutter/glazing prep, and fascia updates",
      "Office partition civil work, flooring, and washroom upgrades",
      "Electrical conduit, lighting, and plumbing infrastructure modernization",
      "Exterior painting, signage framing, and entrance paving",
    ],
    considerations: [
      "Clear scheduling helps businesses reopen or lease out renovated spaces promptly.",
    ],
    benefits: [
      "Practical, durable commercial finishes",
      "Single contractor managing civil, plumbing, electrical, and exterior works",
    ],
    faqs: [
      {
        question: "Do you renovate standalone shops and showrooms?",
        answer:
          "Yes, we renovate individual retail shops, showrooms, clinics, and multi-floor commercial buildings across Haridwar, Rishikesh, and Dehradun.",
      },
    ],
    relatedServiceSlugs: [
      "building-renovation",
      "commercial-construction",
      "retail-building-construction",
      "office-building-construction",
    ],
    featuredLocationSlugs: [
      "commercial-construction-in-haridwar",
      "commercial-construction-in-dehradun",
      "commercial-construction-in-rishikesh",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
