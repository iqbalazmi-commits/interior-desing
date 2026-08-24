export type Project = {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Government" | "Bespoke Spaces";
  location: string;
  year: string;
  image: string;
  orientation: "portrait" | "landscape";
};

export const projects: Project[] = [
  { id: "p01", title: "The Mirrored Foyer", category: "Residential", location: "Mumbai, India", year: "2024", image: "/images/projects/project-01.jpg", orientation: "portrait" },
  { id: "p02", title: "Amber Living", category: "Residential", location: "Mumbai, India", year: "2024", image: "/images/projects/project-02.jpg", orientation: "landscape" },
  { id: "p03", title: "Walnut & Warmth", category: "Residential", location: "Mumbai, India", year: "2023", image: "/images/projects/project-03.jpg", orientation: "landscape" },
  { id: "p04", title: "The Bronze Bedroom", category: "Residential", location: "Mumbai, India", year: "2023", image: "/images/projects/project-04.jpg", orientation: "landscape" },
  { id: "p05", title: "The Gilded Display Wall", category: "Residential", location: "London, UK", year: "2024", image: "/images/projects/project-05.jpg", orientation: "portrait" },
  { id: "p06", title: "The Chef's Galley", category: "Residential", location: "Mumbai, India", year: "2023", image: "/images/projects/project-06.jpg", orientation: "landscape" },
  { id: "p07", title: "The Starlit Dressing Wall", category: "Residential", location: "London, UK", year: "2024", image: "/images/projects/project-07.jpg", orientation: "portrait" },
  { id: "p08", title: "The Midnight Suite", category: "Residential", location: "Mumbai, India", year: "2023", image: "/images/projects/project-08.jpg", orientation: "landscape" },
  { id: "p09", title: "Stone Vessel Bath", category: "Residential", location: "London, UK", year: "2024", image: "/images/projects/project-09.jpg", orientation: "portrait" },
  { id: "p10", title: "The Slate Rain Shower", category: "Residential", location: "Dubai, UAE", year: "2024", image: "/images/projects/project-10.jpg", orientation: "portrait" },
  { id: "p11", title: "The Obsidian Powder Room", category: "Residential", location: "Mumbai, India", year: "2023", image: "/images/projects/project-11.jpg", orientation: "portrait" },
  { id: "p12", title: "The Night Terrace", category: "Residential", location: "London, UK", year: "2024", image: "/images/projects/project-12.jpg", orientation: "portrait" },
  { id: "p13", title: "The Verdigris Bath", category: "Residential", location: "Mumbai, India", year: "2023", image: "/images/projects/project-13.jpg", orientation: "landscape" },
  { id: "p14", title: "The Gilded Wet Room", category: "Residential", location: "Dubai, UAE", year: "2024", image: "/images/projects/project-14.jpg", orientation: "portrait" },
  { id: "p15", title: "The Garden Bath", category: "Residential", location: "London, UK", year: "2024", image: "/images/projects/project-15.jpg", orientation: "portrait" },
  { id: "p16", title: "The Tufted Arch", category: "Commercial", location: "Mumbai, India", year: "2025", image: "/images/projects/project-16.jpg", orientation: "portrait" },
  { id: "p17", title: "The Reception Suite", category: "Commercial", location: "Mumbai, India", year: "2025", image: "/images/projects/project-17.jpg", orientation: "portrait" },
  { id: "p18", title: "The Demo Kitchen", category: "Commercial", location: "Mumbai, India", year: "2025", image: "/images/projects/project-18.jpg", orientation: "landscape" },
  { id: "p19", title: "The Trophy Cabinet Boardroom", category: "Commercial", location: "Mumbai, India", year: "2025", image: "/images/projects/project-19.jpg", orientation: "portrait" },
  { id: "p20", title: "The Branded Boardroom", category: "Commercial", location: "Mumbai, India", year: "2025", image: "/images/projects/project-20.jpg", orientation: "portrait" },
  { id: "p21", title: "The Screening Room", category: "Commercial", location: "Mumbai, India", year: "2025", image: "/images/projects/project-21.jpg", orientation: "portrait" },
  { id: "p22", title: "The Pantry Nook", category: "Commercial", location: "Mumbai, India", year: "2025", image: "/images/projects/project-22.jpg", orientation: "portrait" },
  { id: "p23", title: "The Pantry Counter", category: "Commercial", location: "Mumbai, India", year: "2025", image: "/images/projects/project-23.jpg", orientation: "portrait" },
  { id: "p24", title: "The Glass Entrance", category: "Commercial", location: "Mumbai, India", year: "2025", image: "/images/projects/project-24.jpg", orientation: "portrait" },
  { id: "p25", title: "The Front Desk", category: "Commercial", location: "Mumbai, India", year: "2025", image: "/images/projects/project-25.jpg", orientation: "portrait" },
  { id: "p26", title: "The Bulb-Lit Pantry", category: "Government", location: "Govandi, Mumbai, India", year: "2026", image: "/images/projects/project-26.jpg", orientation: "portrait" },
  { id: "p27", title: "The Rafter Detail", category: "Government", location: "Govandi, Mumbai, India", year: "2026", image: "/images/projects/project-27.jpg", orientation: "portrait" },
  { id: "p28", title: "The Service Hall", category: "Government", location: "Govandi, Mumbai, India", year: "2026", image: "/images/projects/project-28.jpg", orientation: "portrait" },
  { id: "p29", title: "The Fan-Lit Corridor", category: "Government", location: "Govandi, Mumbai, India", year: "2026", image: "/images/projects/project-29.jpg", orientation: "portrait" },
  { id: "p30", title: "The Counter Joinery", category: "Government", location: "Govandi, Mumbai, India", year: "2026", image: "/images/projects/project-30.jpg", orientation: "portrait" },
];

export const studios = [
  {
    id: "mumbai",
    name: "Mumbai Studio",
    established: "2015",
    address: "World Trade Centre, Tower 1, Arcade, Cuffe Parade, Colaba, Mumbai 400005, India",
    phone: "+91 9987567602",
    phoneHref: "tel:+919987567602",
    coords: { x: 68, y: 46 },
  },
  {
    id: "london",
    name: "London Studio",
    established: "2024",
    address: "Unit 19, 1–13 Adler Street, London E1 1EG, United Kingdom",
    phone: "+44 7741856782",
    phoneHref: "tel:+447741856782",
    coords: { x: 47, y: 24 },
  },
  {
    id: "middle-east",
    name: "Middle East Presence",
    established: "2024",
    address: "Regional Inquiries & Private Consultations",
    phone: "",
    phoneHref: "",
    coords: { x: 58, y: 42 },
  },
];

export const contact = {
  email: "enquiries@spacedesigning.co.uk",
  emailHref: "mailto:enquiries@spacedesigning.co.uk",
  whatsapp: "+44 7741856782",
  whatsappHref: "https://wa.me/447741856782",
  instagram: "@signature_bymaria",
  instagramHref: "https://instagram.com/signature_bymaria",
  linkedin: "SpaceDesigning Limited",
  linkedinHref: "https://www.linkedin.com/company/spacedesgning-limited",
};

export const services = [
  {
    title: "Spatial Planning",
    description:
      "Strategic space analysis and architectural layout planning that balances flow, function, and atmosphere — the foundation of every project we take on.",
  },
  {
    title: "Turnkey Interior Design",
    description:
      "End-to-end design and execution, from concept development through final styling, delivered as a single seamless engagement.",
  },
  {
    title: "Bespoke Joinery",
    description:
      "Custom-fabricated cabinetry, panelling, and furniture pieces engineered in-studio to exacting tolerances and finished by hand.",
  },
  {
    title: "Corporate Architecture",
    description:
      "Workplace and commercial environments designed to project brand identity through material, light, and considered spatial hierarchy.",
  },
];

export const processSteps = [
  { step: "01", title: "Consultation", description: "Understanding the brief, the site, and the life the space needs to hold." },
  { step: "02", title: "Concept", description: "Mood, material, and spatial narrative distilled into a singular design direction." },
  { step: "03", title: "Design Development", description: "Detailed drawings, joinery specification, and material sourcing across our global partners." },
  { step: "04", title: "Execution", description: "On-site delivery managed by our project teams, with the same rigor across every studio." },
  { step: "05", title: "Handover", description: "Final styling and a walkthrough — the space ready to be lived in." },
];
