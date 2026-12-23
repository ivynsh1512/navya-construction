export interface ProjectItem {
  slug: string;
  title: string;
  category:
    | "Resort Projects"
    | "Hotel Projects"
    | "Residential Projects"
    | "Commercial Projects"
    | "Civil Work"
    | "Renovation";
  location: string;
  status: string;
  isSuppliedReference: boolean;
  shortDescription: string;
  fullDescription: string;
  scopeOfWork: string[];
  constructionDetails: {
    label: string;
    value: string;
  }[];
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
  relatedServices: { label: string; href: string }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "foothill-resort-wing-and-pool-courtyard",
    title: "Two-Story Foothill Resort Wing & Pool Courtyard",
    category: "Resort Projects",
    location: "Rishikesh / Uttarakhand Foothills Corridor",
    status: "Supplied Project Showcase",
    isSuppliedReference: true,
    shortDescription:
      "A two-story hospitality accommodation wing featuring pitched gable roofing, steel-framed corridor balconies, landscaped stone walkways, and an outdoor swimming pool courtyard.",
    fullDescription:
      "This hospitality resort showcase illustrates multi-room accommodation block construction suited for Rishikesh and Uttarakhand's foothill destinations. The layout combines ground and upper-level guest suites with covered external corridors, durable exterior plastering, metal railing balustrades, and a central landscaped lawn with stone paver walkways leading to a tiled swimming pool deck.",
    scopeOfWork: [
      "Two-story structural framing and masonry execution",
      "Multi-bay pitched roof truss fabrication and sheet roofing",
      "External steel staircase and dual-level corridor balconies",
      "Courtyard stone walkway paving and lawn landscaping",
      "Outdoor swimming pool civil tanking, tiling, and perimeter deck",
      "Exterior architectural lighting and facade finishing",
    ],
    constructionDetails: [
      { label: "Building Format", value: "Two-Story Multi-Bay Hospitality Wing" },
      { label: "Roofing System", value: "Fabricated Steel Truss with Pitched Gables" },
      { label: "Outdoor Amenities", value: "Tiled Swimming Pool & Landscaped Lawn" },
      { label: "Circulation", value: "Covered External Corridor & Steel Staircase" },
    ],
    images: [
      {
        src: "/images/projects/resort-pool-courtyard-uttarakhand.jpg",
        alt: "Two-story resort wing overlooking swimming pool and landscaped lawn with Uttarakhand hills in background",
        caption: "Elevated view of the two-story resort wing, stone walkway, and swimming pool courtyard.",
      },
      {
        src: "/images/projects/resort-wing-lawn-walkway.jpg",
        alt: "Resort guest room wing facade with stone paver walkway and outdoor garden seating",
        caption: "Ground and first-floor guest rooms opening onto the landscaped courtyard.",
      },
      {
        src: "/images/projects/resort-evening-led-elevation.jpg",
        alt: "Evening elevation of the resort building with warm LED strip lighting along the upper balcony",
        caption: "Evening architectural elevation featuring warm linear balcony lighting.",
      },
    ],
    relatedServices: [
      { label: "Resort Construction", href: "/resort-construction" },
      { label: "Luxury Resort Construction", href: "/luxury-resort-construction" },
      { label: "Hospitality Construction", href: "/hospitality-construction" },
      { label: "Resort Construction in Rishikesh", href: "/resort-construction-in-rishikesh" },
    ],
  },
  {
    slug: "steel-roof-truss-and-resort-structural-framing",
    title: "Hospitality Structural Framing & Steel Roof Truss Work",
    category: "Civil Work",
    location: "Uttarakhand Foothills",
    status: "Supplied Construction Progress Showcase",
    isSuppliedReference: true,
    shortDescription:
      "Structural stage of a multi-bay hospitality building showing fabricated steel roof trusses, masonry/panel walls, and balcony railing installation.",
    fullDescription:
      "Captured during active construction, this showcase highlights the structural and civil work behind multi-bay resort and hotel wings. Precision-welded steel roof trusses span across load-bearing columns and masonry walls, paired with fabricated balcony railings and clean window/door openings prepared for weather-resistant hospitality finishing.",
    scopeOfWork: [
      "Reinforced column and beam structural framework",
      "Custom steel roof truss fabrication and erection",
      "Exterior wall masonry and weather-proofing preparation",
      "Balcony parapet and metal safety railing installation",
      "Door and window frame structural openings",
    ],
    constructionDetails: [
      { label: "Structural Focus", value: "Columns, Masonry Walls & Steel Roof Trusses" },
      { label: "Roof Geometry", value: "Multi-Gable Pitched Frame" },
      { label: "Safety Features", value: "Integrated Steel Balcony Railings" },
      { label: "Application", value: "Resorts, Hotels & Guest Houses" },
    ],
    images: [
      {
        src: "/images/projects/resort-steel-roof-truss-framing.jpg",
        alt: "Resort building under construction showing fabricated steel roof trusses and balcony railings against blue sky",
        caption: "Steel roof truss framing and upper-floor balcony railings during construction.",
      },
      {
        src: "/images/projects/resort-two-story-facade.jpg",
        alt: "Completed two-story resort wing facade with pitched roofs and dark wood doors",
        caption: "Finished elevation after roofing, plastering, and door/window installation.",
      },
    ],
    relatedServices: [
      { label: "Civil Construction Work", href: "/civil-construction" },
      { label: "Building Construction", href: "/building-construction" },
      { label: "Hotel Construction", href: "/hotel-construction" },
      { label: "Civil Contractor in Rishikesh", href: "/civil-contractor-in-rishikesh" },
    ],
  },
  {
    slug: "boutique-courtyard-guest-accommodation-block",
    title: "Boutique Courtyard Guest Accommodation Block",
    category: "Hotel Projects",
    location: "Haridwar – Rishikesh – Dehradun Corridor",
    status: "Supplied Project Showcase",
    isSuppliedReference: true,
    shortDescription:
      "Multi-unit boutique guest accommodation block with uniform suite entries, planter borders, and outdoor dining lawn.",
    fullDescription:
      "Designed for boutique hotels, wellness retreats, and pilgrim or tourist guest houses in Uttarakhand, this accommodation block maximizes guest capacity without sacrificing outdoor greenery. Each ground-floor suite opens to a manicured lawn border while upper-floor rooms enjoy sheltered balcony views.",
    scopeOfWork: [
      "Multi-suite room layout and partition masonry",
      "Plumbing, drainage, and electrical conduit rough-in",
      "Uniform timber-finish doors and glazed window installations",
      "Planter bed edging and stone walkway paving",
      "Exterior textured finish and protective weather coating",
    ],
    constructionDetails: [
      { label: "Property Type", value: "Boutique Guest House / Resort Wing" },
      { label: "Levels", value: "Ground + First Floor" },
      { label: "Landscaping", value: "Paved Lawn Walkways & Perimeter Planters" },
      { label: "Suitable Markets", value: "Haridwar, Rishikesh & Dehradun" },
    ],
    images: [
      {
        src: "/images/projects/resort-daytime-courtyard-view.jpg",
        alt: "Daytime view of boutique resort accommodation block with green lawn and stone pavers",
        caption: "Daytime courtyard view showcasing guest room bays and lawn seating.",
      },
      {
        src: "/images/projects/resort-wing-lawn-walkway.jpg",
        alt: "Guest accommodation exterior with garden umbrella and stone walkway",
        caption: "Outdoor hospitality seating area adjacent to the ground-floor suites.",
      },
    ],
    relatedServices: [
      { label: "Guest House Construction", href: "/guest-house-construction" },
      { label: "Homestay Construction", href: "/homestay-construction" },
      { label: "Hotel Construction", href: "/hotel-construction" },
      { label: "Hotel Construction in Haridwar", href: "/hotel-construction-in-haridwar" },
    ],
  },
];
