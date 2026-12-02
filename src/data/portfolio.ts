export type ProjectFilterGroup =
  | "All"
  | "Web & Architecture"
  | "Agency & Brand"
  | "Industrial & B2B"
  | "E-Commerce";

export interface ProjectGalleryItem {
  id: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  number: string;
  slug: string;
  title: string;
  year: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, "All">;
  role: string;
  timeline: string;
  deliverables: string[];
  image: string;
  alt: string;
  summary: string;
  intro: string;
  challenge: string;
  approach: string;
  highlights: { label: string; detail: string }[];
  outcomes: string[];
  gallery: ProjectGalleryItem[];
  featuredLayout: "wide" | "tall" | "center" | "compact" | "feature";
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  current?: boolean;
  summary: string;
  points: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  note?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  output: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const imageUrl = (id: string, width = 1400, quality = 85) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;

export const SOCIAL_LINKS = [
  { label: "Dribbble", href: "https://dribbble.com/mlstvff", handle: "@mlstvff" },
  { label: "Instagram", href: "https://instagram.com/mlstvff", handle: "@mlstvff" },
  {
    label: "LinkedIn",
    href: "https://id.linkedin.com/in/maulstuff",
    handle: "/in/maulstuff",
  },
];

export const HERO_STATS = [
  { value: 3, suffix: "+", label: "Years of experience" },
  { value: 5, suffix: "", label: "Selected case studies" },
  { value: 5, suffix: "", label: "Teams & companies" },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "UX Research & Strategy",
    description:
      "Uncovering user needs through interviews, audits, and behavioral insights to frame the right problem before pushing pixels.",
    tags: ["User Interviews", "Journey Mapping", "Information Architecture"],
  },
  {
    number: "02",
    title: "UI & Visual Design",
    description:
      "Crafting crisp, accessible interfaces with strong typographic hierarchy, balanced spacing, and brand-true visual language.",
    tags: ["Websites", "Mobile Apps", "SaaS Dashboards"],
  },
  {
    number: "03",
    title: "Prototyping & Testing",
    description:
      "Bringing flows to life with interactive Figma prototypes to validate usability, remove friction, and align stakeholders early.",
    tags: ["Interactive Flows", "Usability Testing", "Micro-interactions"],
  },
  {
    number: "04",
    title: "Design Systems",
    description:
      "Building scalable component libraries, tokens, and documentation so design and engineering teams ship consistently faster.",
    tags: ["Component Libraries", "Design Tokens", "Dev Handoff"],
  },
  {
    number: "05",
    title: "End-to-End Product Design",
    description:
      "Partnering from early discovery through engineering QA to connect user clarity with measurable business outcomes.",
    tags: ["Discovery to Ship", "Responsive Systems", "Design QA"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: "001",
    slug: "archy-industries",
    title: "Archy Industries",
    year: "2023",
    category: "ARCHITECTURE & PROPERTY WEB",
    filterGroup: "Web & Architecture",
    role: "UI/UX Designer",
    timeline: "6 Weeks",
    deliverables: ["Editorial Web UI", "Property Explorer", "Responsive System"],
    image: "photo-1600585154340-be6161a56a0c",
    alt: "Minimalist modern architectural residence facade with warm natural light",
    summary:
      "An editorial digital flagship for a modern residential architecture brand, pairing spatial storytelling with structured home exploration.",
    intro:
      "A modern digital experience for a residential architecture brand, bringing spatial craftsmanship, lifestyle, and contemporary living together through a refined online presence.",
    challenge:
      "Create a clear and engaging property website that showcases architectural details, communicates the value of each residence, and helps prospective buyers compare home variants without visual clutter.",
    approach:
      "Designed an editorial experience anchored by generous whitespace, architectural photography, and an understated navigation system. An asymmetrical grid establishes calm visual rhythm, while structured specification sheets and intuitive variant selectors simplify property discovery.",
    highlights: [
      {
        label: "Editorial Hierarchy",
        detail: "Full-bleed architectural framing paired with scannable specification drawers.",
      },
      {
        label: "Variant Comparison",
        detail: "Clear floor-plan and unit type filtering designed to reduce inquiry friction.",
      },
      {
        label: "Responsive Flow",
        detail: "Seamless mobile property browsing tailored for on-site visits and referrals.",
      },
    ],
    outcomes: [
      "Stronger visual presentation of contemporary residential architecture",
      "Clearer hierarchy for property details, floor plans, and specifications",
      "More intuitive discovery flow across residential models and variants",
    ],
    gallery: [
      {
        id: "photo-1600585154340-be6161a56a0c",
        title: "Homepage Direction",
        description: "Editorial hero framing and architectural positioning.",
      },
      {
        id: "photo-1600607687939-ce8a6c25118c",
        title: "Interior Showcase",
        description: "Generous whitespace balancing photography with specifications.",
      },
      {
        id: "photo-1600566753376-12c8ab7fb75b",
        title: "Property Details",
        description: "Structured material palette and home configuration overview.",
      },
      {
        id: "photo-1512917774080-9991f1c4c750",
        title: "Responsive Grid",
        description: "Consistent editorial proportions across desktop and mobile.",
      },
    ],
    featuredLayout: "wide",
  },
  {
    number: "002",
    slug: "madhouse",
    title: "Madhouse",
    year: "2024",
    category: "CREATIVE & DIGITAL AGENCY",
    filterGroup: "Agency & Brand",
    role: "UI/UX Designer",
    timeline: "8 Weeks",
    deliverables: ["Agency Website", "Interactive Prototypes", "Design System"],
    image: "photo-1618005182384-a83a8bd57fbe",
    alt: "Bold abstract dark sculptural 3D digital visual representing Madhouse agency",
    summary:
      "A high-contrast, typographically driven digital home for Bandung creative agency Madhouse to showcase multidisciplinary work and team culture.",
    intro:
      "A bold digital experience for a creative agency that turns ambitious ideas into distinctive visual identities, engaging digital products, and memorable brand campaigns.",
    challenge:
      "Build a distinctive agency website that communicates Madhouse's energetic creative personality, showcases diverse capabilities, and introduces the people behind the work without sacrificing usability or load clarity.",
    approach:
      "Combined expressive display typography, high-contrast dark surfaces, and focused editorial pacing to create an unmistakable studio presence. Structured layouts connect agency positioning, selected case studies, service pillars, and team profiles into a cohesive story.",
    highlights: [
      {
        label: "High-Contrast Identity",
        detail: "Bold typography and dark surfaces that let client work stand out immediately.",
      },
      {
        label: "Case Study Storytelling",
        detail: "Modular showcase templates tailored for branding, web, and campaign work.",
      },
      {
        label: "Interactive Prototypes",
        detail: "Validated motion timing and client inquiry flows directly with stakeholders.",
      },
    ],
    outcomes: [
      "Distinctive digital identity reflecting the agency's creative character",
      "Clearer presentation of services, selected projects, and studio team",
      "Immersive browsing experience driven by typography and strong visual pacing",
    ],
    gallery: [
      {
        id: "photo-1618005182384-a83a8bd57fbe",
        title: "Brand Presence",
        description: "High-contrast hero composition with bold typographic rhythm.",
      },
      {
        id: "photo-1558655146-d09347e92766",
        title: "Design Language",
        description: "Modular grid tokens and expressive motion cues.",
      },
      {
        id: "photo-1559028012-481c04fa702d",
        title: "Work Archive",
        description: "Clean project indexing for rapid client screening.",
      },
      {
        id: "photo-1460925895917-afdab827c52f",
        title: "Studio Capabilities",
        description: "Structured service architecture paired with clear inquiry paths.",
      },
    ],
    featuredLayout: "tall",
  },
  {
    number: "003",
    slug: "atexco",
    title: "Atexco",
    year: "2023",
    category: "INDUSTRIAL & DIGITAL PRINTING",
    filterGroup: "Industrial & B2B",
    role: "UI/UX Designer",
    timeline: "6 Weeks",
    deliverables: ["Corporate Website", "Product Catalog UX", "Visual Guidelines"],
    image: "photo-1581091226825-a6a2a5aee158",
    alt: "Precision industrial technology machinery in a clean modern facility",
    summary:
      "A product-focused corporate experience for Atexco, translating complex industrial digital textile machinery into a clear B2B discovery journey.",
    intro:
      "A corporate digital experience for Atexco, presenting advanced digital printing machinery and industrial textile solutions through a modern, product-first website.",
    challenge:
      "Present complex industrial printing machinery in a way that feels accessible and trustworthy, helping B2B buyers compare models, inspect technical specs, and understand real textile applications.",
    approach:
      "Paired a disciplined corporate grid with Atexco's signature blue visual identity, crisp typography, and prominent machinery showcases. Dedicated catalog sections, textile output galleries, and company milestones guide procurement teams effortlessly.",
    highlights: [
      {
        label: "Technical Clarity",
        detail: "Transformed dense machinery specs into structured, scannable comparison blocks.",
      },
      {
        label: "Blue Brand Architecture",
        detail: "Cohesive industrial palette reinforcing engineering precision and reliability.",
      },
      {
        label: "Application-Led Discovery",
        detail: "Connected machine specs directly to real textile outputs and use cases.",
      },
    ],
    outcomes: [
      "Clearer presentation of digital printing machinery and product ranges",
      "Cohesive corporate identity anchored around Atexco's blue visual language",
      "Structured B2B journey linking company credibility, applications, and tech specs",
    ],
    gallery: [
      {
        id: "photo-1581091226825-a6a2a5aee158",
        title: "Machinery Showcase",
        description: "Hero spotlight highlighting precision engineering and scale.",
      },
      {
        id: "photo-1518770660439-4636190af475",
        title: "Technical Architecture",
        description: "Scannable specification tables for B2B procurement teams.",
      },
      {
        id: "photo-1551288049-bebda4e38f71",
        title: "Capability Overview",
        description: "Data-driven performance metrics and production throughput highlights.",
      },
      {
        id: "photo-1460925895917-afdab827c52f",
        title: "Catalog Navigation",
        description: "Streamlined product categorization across industrial lines.",
      },
    ],
    featuredLayout: "center",
  },
  {
    number: "004",
    slug: "putra-mutiara-jaya",
    title: "Putra Mutiara Jaya",
    year: "2024",
    category: "INDUSTRIAL PRINTING SOLUTIONS",
    filterGroup: "Industrial & B2B",
    role: "UI/UX Designer",
    timeline: "5 Weeks",
    deliverables: ["Corporate Redesign", "Service Architecture", "Responsive UI"],
    image: "photo-1518770660439-4636190af475",
    alt: "High-precision industrial electronic engineering hardware close-up",
    summary:
      "A clean, trust-driven B2B website for Putra Mutiara Jaya connecting digital printing hardware, after-sales support, and enterprise solutions.",
    intro:
      "A modern corporate website for Putra Mutiara Jaya, presenting digital printing machinery and end-to-end printing solutions through a clear, customer-focused digital experience.",
    challenge:
      "Build a professional online presence that communicates PMJ's technical expertise, highlights product capabilities, and builds enterprise buyer confidence through transparent service information.",
    approach:
      "Crafted a clean, light-themed interface with disciplined typographic hierarchy, a refined blue-and-white visual identity, and focused product imagery. Modular content blocks connect company credentials, industry applications, and consultation triggers.",
    highlights: [
      {
        label: "Scannable Service Pages",
        detail: "Clear separation between hardware lineup, maintenance support, and training.",
      },
      {
        label: "Trust-First Structure",
        detail: "Surfaced company track record and enterprise values early in the journey.",
      },
      {
        label: "Focused CTAs",
        detail: "Consistent consultation touchpoints placed at high-intent decision moments.",
      },
    ],
    outcomes: [
      "More scannable service pages with clear visual hierarchy",
      "Consistent responsive patterns across desktop, tablet, and mobile",
      "Organized experience connecting company profile, product offerings, and clearer calls to action",
    ],
    gallery: [
      {
        id: "photo-1518770660439-4636190af475",
        title: "Enterprise Overview",
        description: "Clean corporate positioning built for industrial buyers.",
      },
      {
        id: "photo-1498050108023-c5249f4df085",
        title: "Product Structure",
        description: "Balanced white space and legible blue accent hierarchy.",
      },
      {
        id: "photo-1551650975-87deedd944c3",
        title: "Mobile Experience",
        description: "Responsive service lookup optimized for field sales and clients.",
      },
      {
        id: "photo-1517292987719-0369a794ec0f",
        title: "Inquiry Flow",
        description: "Direct consultation pathways reducing lead drop-off.",
      },
    ],
    featuredLayout: "compact",
  },
  {
    number: "005",
    slug: "the-aesthetics-skin",
    title: "The Aesthetics Skin",
    year: "2025",
    category: "BEAUTY & SKINCARE E-COMMERCE",
    filterGroup: "E-Commerce",
    role: "UI/UX Designer",
    timeline: "7 Weeks",
    deliverables: ["E-Commerce Storefront", "Filter & Discovery UX", "Mobile Shopping"],
    image: "photo-1616394584738-fc6e612e71b9",
    alt: "Clean contemporary skincare beauty editorial portrait with soft calm lighting",
    summary:
      "A calm, editorial skincare e-commerce storefront designed to unite brand storytelling with effortless skin-type product discovery.",
    intro:
      "A modern skincare e-commerce experience designed to bring beauty, self-care, and intuitive product discovery together through a refined, approachable digital storefront.",
    challenge:
      "Create a beauty shopping experience that balances warm brand storytelling with practical filtering—helping shoppers quickly identify products suited to their skin concerns and navigate checkout with confidence.",
    approach:
      "Developed a serene, light-first interface pairing soft lavender accents, rounded surfaces, and expressive skincare photography. Structured collections, skin-type selectors, ingredient highlights, and clear price controls streamline discovery without losing editorial warmth.",
    highlights: [
      {
        label: "Skin-Type Discovery",
        detail: "Guided category and skin-concern filters that simplify choosing the right routine.",
      },
      {
        label: "Editorial Storefront",
        detail: "Soft visual cadence blending self-care storytelling with high-clarity product cards.",
      },
      {
        label: "Frictionless Mobile Shop",
        detail: "Thumb-friendly filtering, quick-add actions, and transparent cart summary.",
      },
    ],
    outcomes: [
      "Cohesive visual identity reflecting modern beauty and self-care positioning",
      "Better organized exploration across skincare collections and skin concerns",
      "Balanced shopping journey combining editorial storytelling with practical conversion UX",
    ],
    gallery: [
      {
        id: "photo-1616394584738-fc6e612e71b9",
        title: "Storefront Editorial",
        description: "Calm beauty direction balancing warmth and clarity.",
      },
      {
        id: "photo-1556228720-195a672e8a03",
        title: "Collection Grid",
        description: "Clean product cards with clear skin-type indicators.",
      },
      {
        id: "photo-1570172619644-dfd03ed5d881",
        title: "Product Detail",
        description: "Ingredient breakdown, routine pairing, and confident add-to-bag.",
      },
      {
        id: "photo-1551650975-87deedd944c3",
        title: "Mobile Shopping",
        description: "Effortless browsing and filtering on handheld devices.",
      },
    ],
    featuredLayout: "feature",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Astronacci International",
    role: "UI/UX Designer",
    period: "May 2024 — Present",
    location: "Jakarta, Indonesia",
    type: "Full-time",
    current: true,
    summary:
      "Leading interface design for A-CLUB trading education products across iOS, Android, and web while supporting conversion landing pages.",
    points: [
      "Designed user interfaces for trading education platforms (A-CLUB) shipped across App Store, Play Store, and web.",
      "Created high-converting landing pages for marketing campaigns and customer data management workflows.",
      "Analyzed customer and stakeholder requirements to drive continuous web and mobile product updates.",
    ],
  },
  {
    company: "Madhouse (Marketing Advertising House)",
    role: "UI/UX Designer",
    period: "May 2023 — Mar 2024",
    location: "Bandung, Indonesia",
    type: "Full-time",
    summary:
      "Delivered end-to-end UX research, interface design, and interactive prototypes across agency client websites, SaaS dashboards, and mobile apps.",
    points: [
      "Conducted and synthesized user research through interviews, surveys, and behavioral observations.",
      "Created wireframes and high-fidelity UI layouts for corporate websites, SaaS dashboards, and mobile apps.",
      "Built interactive prototypes for stakeholder reviews and client pitches.",
    ],
  },
  {
    company: "Circlegeo",
    role: "UI/UX Designer",
    period: "Feb 2023 — May 2023",
    location: "Bandung, Indonesia",
    type: "Contract",
    summary:
      "Designed specialized geospatial dashboard interfaces built to monitor real-time offshore maritime conditions.",
    points: [
      "Designed and refined geographic monitoring dashboards for offshore maritime operations and data visualization.",
      "Structured dense map telemetry and operational status indicators for rapid operator comprehension.",
    ],
  },
  {
    company: "Zat App",
    role: "UI/UX Designer",
    period: "Apr 2022 — Sep 2022",
    location: "Riyadh, Saudi Arabia (Remote)",
    type: "Contract",
    summary:
      "Collaborated remotely with founders and engineers to translate UX research into clean, structured mobile application interfaces.",
    points: [
      "Translated UX research insights into functional, user-friendly mobile product interfaces.",
      "Created wireframes and structured mobile layouts aligned with engineering constraints.",
      "Built interactive prototypes for founder demos and developer handoff.",
    ],
  },
  {
    company: "Yayasan Hasnur Centre",
    role: "UI/UX Designer",
    period: "Apr 2021 — Dec 2021",
    location: "Banjarmasin, Indonesia",
    type: "Program / Internship",
    summary:
      "Developed foundational product design craft across web platforms, SaaS dashboards, and usability-tested prototypes.",
    points: [
      "Analyzed project briefs with mentors to uncover user goals and key usability challenges.",
      "Designed wireframes and interfaces for websites, SaaS dashboards, and mobile applications.",
      "Built interactive prototypes for stakeholder presentations and usability testing sessions.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    school: "Universitas Langlangbuana Bandung",
    degree: "Bachelor’s Degree in Informatics Engineering",
    period: "2018 — 2022",
    note: "GPA 3.51 / 4.00",
  },
  {
    school: "SMK Angkasa 1 Margahayu",
    degree: "Computer and Network Engineering",
    period: "2015 — 2018",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "UX Design Facilitator",
    issuer: "Dicoding",
    date: "April 2024",
  },
  {
    title: "Google UX Design Certificate",
    issuer: "Coursera × Google",
    date: "September 2023",
  },
  {
    title: "UI/UX Designer & Researcher",
    issuer: "Kampus Merdeka",
    date: "December 2021",
  },
];

export const TOOLS_AND_SKILLS = [
  "Figma",
  "UI/UX Design",
  "Design Systems",
  "User Research",
  "Wireframing",
  "Interactive Prototyping",
  "Usability Testing",
  "SaaS Dashboards",
  "Mobile App Design",
  "Web Design",
  "Information Architecture",
  "Developer Handoff",
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the people, business objectives, and product constraints before jumping into visual solutions.",
    output: "Research & insights",
  },
  {
    number: "02",
    title: "Define",
    description:
      "Synthesize findings into a clear problem statement, information architecture, and focused user journeys.",
    output: "Flows & structure",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Explore directions and craft a cohesive interface with strong hierarchy, accessible components, and interactive prototypes.",
    output: "UI & prototype",
    featured: true,
  },
  {
    number: "04",
    title: "Validate & Refine",
    description:
      "Test key flows with users, iterate on friction points, and deliver clean specs ready for engineering.",
    output: "Tested handoff",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What kind of projects do you work on?",
    answer:
      "I focus on UI/UX and product design for websites, mobile apps, SaaS dashboards, and design systems — whether improving an existing product or shaping something from zero to one.",
  },
  {
    question: "What does your design process look like?",
    answer:
      "Every engagement starts with aligning on goals and user needs, followed by information architecture, wireframes, high-fidelity UI exploration, interactive prototyping, and iterative refinement with feedback.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Timelines depend on scope and complexity. A focused landing page or UX audit typically takes 1–2 weeks, while a full website, mobile app, or product redesign ranges from 4–8 weeks.",
  },
  {
    question: "Can we collaborate directly with my engineering team?",
    answer:
      "Yes. With a background in Informatics Engineering, I work closely with developers using structured Figma components, tokens, edge-case states, and clear handoff documentation.",
  },
  {
    question: "Are you available for freelance or full-time opportunities?",
    answer:
      "I’m open to discussing selected freelance projects, design partnerships, and impactful product design opportunities. Feel free to reach out via the contact page or email.",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem;
  next: ProjectItem;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const prev = PROJECTS[(safeIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(safeIndex + 1) % PROJECTS.length];
  return { prev, next };
}
