// Real content sourced from svgrealty.in — no fabricated facts.

export const brand = {
  name: "SVG Realty",
  fullName: "Shri Vinayaka Group",
  tagline: "Your Vision, Our Foundation.",
  motto: "On Time. Every Time.",
  headline: "Building Tomorrow's Landmarks.",
  location: "Greater Noida, Uttar Pradesh, India",
  phone: "+91-80 1020 7777",
  phoneSecondary: "+91-80901 02060",
  email: "marketing@svrt.in",
};

export const stats = [
  { value: 12, suffix: "+", label: "Projects Delivered" },
  { value: 4, suffix: "", label: "Landmarks Underway" },
  { value: 450, suffix: "K+", label: "Sq Ft Under Development" },
  { value: 2, suffix: "", label: "Cities — Noida & Greater Noida" },
];

export type Project = {
  slug: string;
  name: string;
  location: string;
  type: string;
  status: "Delivered" | "Under Construction";
  area?: string;
  image: string;
  description: string;
};

export const featuredProject: Project = {
  slug: "svg-town-square",
  name: "SVG Town Square",
  location: "Alpha-2, Greater Noida",
  type: "Commercial Mixed-Use",
  status: "Under Construction",
  area: "215,000 sq ft each tower",
  image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1600&auto=format&fit=crop",
  description:
    "Twin landmark towers reimagining commercial life in Greater Noida — retail, F&B and premium office suites orchestrated around a shared civic plaza.",
};

export const projects: Project[] = [
  featuredProject,
  {
    slug: "svg-golf-avenue",
    name: "SVG Golf Avenue",
    location: "Site-C, Greater Noida",
    type: "Commercial Mixed-Use",
    status: "Under Construction",
    area: "6,098 sqm",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600&auto=format&fit=crop",
    description: "A refined address for retail and hospitality overlooking the city's green corridor.",
  },
  {
    slug: "svg-central-square",
    name: "SVG Central Square",
    location: "Sector Chi-Phi 3, Greater Noida",
    type: "Commercial Mixed-Use",
    status: "Under Construction",
    area: "12,573 sqm",
    image: "https://images.unsplash.com/photo-1444723121867-7a241cacace9?q=80&w=1600&auto=format&fit=crop",
    description: "A next-generation civic and commercial hub at the heart of Greater Noida's growth corridor.",
  },
  {
    slug: "india-expo-plaza",
    name: "India Expo Plaza",
    location: "Knowledge Park-2, Greater Noida",
    type: "Retail & Entertainment",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
    description: "Home to Miraj Cinema — a world-class entertainment and retail destination.",
  },
  {
    slug: "svg-galleria",
    name: "SVG Galleria",
    location: "Sector-131, Noida",
    type: "Retail",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    description: "An elevated retail experience serving one of Noida's most connected sectors.",
  },
  {
    slug: "svg-heights",
    name: "SVG Heights",
    location: "Sector-P3, Greater Noida",
    type: "Residential",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1571055107559-3e67626fa8be?q=80&w=1600&auto=format&fit=crop",
    description: "Considered residences built on the promise of quality and timely handover.",
  },
  {
    slug: "svg-residency",
    name: "SVG Residency",
    location: "Bulandshahr",
    type: "Residential",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    description: "A residential community grounded in craftsmanship and lasting value.",
  },
  {
    slug: "svg-warehouse",
    name: "SVG Warehouse 1 & 2",
    location: "Bulandshahr",
    type: "Industrial",
    status: "Delivered",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1600&auto=format&fit=crop",
    description: "Large-format logistics infrastructure engineered for scale and efficiency.",
  },
];

export const milestones = [
  {
    chapter: "01",
    title: "A Foundation Laid",
    body: "Shri Vinayaka Group begins building across Greater Noida and Bulandshahr — the first plazas, stores and residencies that would define our name.",
  },
  {
    chapter: "02",
    title: "Industrial Scale",
    body: "SVG Warehouse 1 & 2 rise in Bulandshahr, extending our craft into large-format industrial infrastructure.",
  },
  {
    chapter: "03",
    title: "Retail Redefined",
    body: "SVG Galleria and SVG Heights open across Noida and Greater Noida, bringing considered retail and residential design to fast-growing sectors.",
  },
  {
    chapter: "04",
    title: "A Landmark Destination",
    body: "India Expo Plaza opens at Knowledge Park-2, anchored by Miraj Cinema — a world-class entertainment venue for the region.",
  },
  {
    chapter: "05",
    title: "Building Tomorrow",
    body: "Four new landmarks — SVG Town Square (twin towers), SVG Golf Avenue and SVG Central Square — rise across Greater Noida, carrying the promise of 'On Time. Every Time.' into the future.",
  },
];

export const values = [
  {
    id: "integrity",
    title: "Integrity",
    body: "Every commitment we make is a promise we intend to keep — in contracts, in construction, and in every conversation with the families and businesses who trust us.",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "quality",
    title: "Quality",
    body: "From foundation to finish, our developments are held to a standard that outlasts trends — materials, craftsmanship and design built for decades, not just delivery day.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "on-time",
    title: "On-Time Delivery",
    body: "\"On Time. Every Time.\" isn't a tagline — it's the operating discipline behind every one of our twelve delivered landmarks.",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "transparency",
    title: "Transparency",
    body: "Honest communication from booking to handover and beyond — because trust, once built, is the only foundation worth building on.",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1600&auto=format&fit=crop",
  },
];

export const team = [
  {
    name: "Ankur Mittal",
    role: "Chairman & Managing Director",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1600&auto=format&fit=crop",
    bio: "Sets the vision behind Shri Vinayaka Group's expansion — steering the Group's commitment to ethical, on-time development across Greater Noida.",
  },
  {
    name: "Neeraj Mittal",
    role: "Managing Director",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1600&auto=format&fit=crop",
    bio: "Leads execution across SVG's portfolio, translating the Group's promise of quality and transparency into every project delivered.",
  },
];

export const testimonials = [
  {
    name: "Neha Gupta",
    quote: "Their commitment to quality and attention to detail is impressive. You can genuinely trust SVG Group.",
  },
  {
    name: "Amit Verma",
    quote: "Everything handled perfectly. Their customer-first approach makes a real difference.",
  },
  {
    name: "Rohit Sharma",
    quote: "They truly stand by their 'On Time. Every Time.' promise with smooth, transparent service.",
  },
  {
    name: "Pooja Singh",
    quote: "Investing with SVG was excellent. They deliver as promised, without delays or issues.",
  },
];
