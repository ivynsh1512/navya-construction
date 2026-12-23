export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Resort Construction",
        href: "/resort-construction",
        description: "Boutique resorts, hillside retreats & hospitality wings",
      },
      {
        label: "Hotel Construction",
        href: "/hotel-construction",
        description: "Multi-story hotels, guest houses & homestays",
      },
      {
        label: "Residential Construction",
        href: "/residential-construction",
        description: "Custom homes, villas, bungalows & apartments",
      },
      {
        label: "Commercial Construction",
        href: "/commercial-construction",
        description: "Office buildings, retail complexes & showrooms",
      },
      {
        label: "Civil Construction Work",
        href: "/civil-construction",
        description: "RCC structures, foundations, masonry & site works",
      },
      {
        label: "Renovation & Repair",
        href: "/building-renovation",
        description: "Structural repairs, hotel & residential upgrades",
      },
      {
        label: "All Services (27+)",
        href: "/services",
        description: "Explore our complete construction service directory",
      },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "Reviews", href: "/review" },
  { label: "Contact", href: "/contact-us" },
];

export const FOOTER_SERVICES = [
  { label: "Resort Construction", href: "/resort-construction" },
  { label: "Hotel Construction", href: "/hotel-construction" },
  { label: "Residential Construction", href: "/residential-construction" },
  { label: "Commercial Construction", href: "/commercial-construction" },
  { label: "Civil Construction Work", href: "/civil-construction" },
  { label: "Turnkey Construction", href: "/turnkey-construction" },
  { label: "Building Renovation", href: "/building-renovation" },
  { label: "Villa Construction", href: "/villa-construction" },
];

export const FOOTER_LOCATIONS = [
  { label: "Construction in Haridwar", href: "/construction-company-in-haridwar" },
  { label: "Construction in Rishikesh", href: "/construction-company-in-rishikesh" },
  { label: "Construction in Dehradun", href: "/construction-company-in-dehradun" },
  { label: "Resort Construction in Rishikesh", href: "/resort-construction-in-rishikesh" },
  { label: "Hotel Construction in Haridwar", href: "/hotel-construction-in-haridwar" },
  { label: "Residential Construction in Dehradun", href: "/residential-construction-in-dehradun" },
];

export const FOOTER_LEGAL = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "FAQs", href: "/frequently-asked-questions" },
];
