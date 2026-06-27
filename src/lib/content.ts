import projIndustrial from "@/assets/project-industrial.jpg";
import projHospital from "@/assets/project-hospital.jpg";
import projResidential from "@/assets/project-residential.jpg";
import projLpg from "@/assets/project-lpg.jpg";
import projFlooring from "@/assets/project-flooring.jpg";

export const company = {
  name: "KP Constructions",
  established: "June 2021",
  hq: "Trichy, Tamil Nadu, India",
  phone: "+91 86108 36498",
  email: "info@kpconstructions.in",
  hours: "Mon–Sat · 9:00–18:00",
  tagline: "Engineering tomorrow's infrastructure, today.",
  intro:
    "KP Constructions is a multidisciplinary construction firm delivering precision-built residential, commercial, industrial and steel-structure projects across South India. Founded in 2021, we partner with clients who demand structural integrity, on-time delivery and uncompromised quality.",
};

export const services = [
  {
    slug: "residential",
    title: "Residential Construction",
    short: "Homes engineered for permanence — designed to elevate daily life.",
    benefits: ["Custom architecture", "Vaastu compliance", "30-year structural warranty"],
    image: projResidential,
  },
  {
    slug: "commercial",
    title: "Commercial Construction",
    short: "Offices, retail and hospitality buildings built around your business model.",
    benefits: ["Fast-track delivery", "MEP coordinated", "BMS-ready infrastructure"],
    image: projHospital,
  },
  {
    slug: "industrial",
    title: "Industrial Construction",
    short: "Heavy-duty industrial facilities engineered for scale, safety and uptime.",
    benefits: ["IS-code compliance", "Load-rated flooring", "Process-flow optimized"],
    image: projIndustrial,
  },
  {
    slug: "steel-structure",
    title: "Steel Structure Works",
    short: "Pre-engineered and custom steel structures for spans of any ambition.",
    benefits: ["PEB design-build", "Tekla detailed", "Galvanized finish"],
    image: projIndustrial,
  },
  {
    slug: "infrastructure",
    title: "Infrastructure Projects",
    short: "Public and private infrastructure delivered with engineering rigor.",
    benefits: ["Civil + structural", "Site grading", "Utility integration"],
    image: projLpg,
  },
  {
    slug: "turnkey",
    title: "Turnkey Construction",
    short: "Single-point accountability from blueprint to handover keys.",
    benefits: ["Single contract", "Fixed timeline", "Quality guaranteed"],
    image: projFlooring,
  },
] as const;

export const ongoing = [
  { title: "Residential Apartment G+3", location: "Trichy", area: "—", progress: 62, type: "Residential" },
  { title: "Multi-Specialty Hospital", location: "Trichy", area: "150,000 sqft", progress: 38, type: "Healthcare" },
  { title: "Hospital Block", location: "Chidambaram", area: "20,000 sqft", progress: 71, type: "Healthcare" },
] as const;

export const completed = [
  { title: "Industrial Building", location: "Siruganur", area: "5 Acre", year: "2024", type: "Industrial", image: projIndustrial },
  { title: "Industrial Building", location: "Thuvakudi", area: "2 Acre", year: "2023", type: "Industrial", image: projIndustrial },
  { title: "Industrial Building", location: "Gangaikontan", area: "3 Acre", year: "2023", type: "Industrial", image: projIndustrial },
  { title: "LPG Bunk", location: "Trichy", area: "Site Works", year: "2023", type: "Infrastructure", image: projLpg },
  { title: "LPG Bunk", location: "Devakottai", area: "Site Works", year: "2022", type: "Infrastructure", image: projLpg },
  { title: "Industrial Flooring", location: "Suriyan Mark, Trichy", area: "Full Plant", year: "2022", type: "Specialty", image: projFlooring },
] as const;

export const clients = [
  "KR Fuels", "KR Gases Pvt. Ltd.", "SR Craft", "Lasan Healthcare", "KP Transports",
  "Suriyan Mark", "Saranathan College of Engineering", "Dr. Vasudevan Hospital",
];

export const reasons = [
  { title: "Quality Assurance", body: "Three-stage QC on every pour, weld and finish — documented and signed." },
  { title: "Experienced Engineers", body: "Site teams led by civil and structural engineers with decades of field tenure." },
  { title: "On-Time Delivery", body: "Critical-path scheduling and weekly client reporting keep every milestone visible." },
  { title: "Industrial Expertise", body: "From 5-acre plants to specialty industrial flooring — heavy industry is in our DNA." },
  { title: "Latest Technology", body: "BIM coordination, drone surveys and digital handovers as standard, not extras." },
  { title: "Safety First", body: "Zero-harm culture with on-site EHS officers and IS 45001-aligned protocols." },
  { title: "Client Satisfaction", body: "98% of clients return for their next build. Relationships are our real foundation." },
];

export const process = [
  { step: "01", title: "Planning", body: "Site survey, feasibility, regulatory clearance roadmap." },
  { step: "02", title: "Design", body: "Architectural, structural, MEP and BIM coordination." },
  { step: "03", title: "Engineering", body: "Tendering, procurement, value-engineered specifications." },
  { step: "04", title: "Construction", body: "Disciplined execution with weekly client reporting." },
  { step: "05", title: "Inspection", body: "Independent QA/QC, snagging, statutory commissioning." },
  { step: "06", title: "Handover", body: "Digital twin, O&M manuals, defect-liability support." },
];

export const testimonials = [
  {
    quote:
      "KP Constructions completed our 5-acre industrial facility ahead of schedule and under budget. Their site discipline is the best we've worked with.",
    name: "Mr. Rajan K.", role: "Operations Director, KR Fuels",
  },
  {
    quote:
      "The hospital build is critical infrastructure — we needed a contractor who could think clinically. KP delivered exactly that.",
    name: "Dr. Vasudevan", role: "Dr. Vasudevan Hospital, Chidambaram",
  },
  {
    quote:
      "Industrial flooring is unforgiving work. Two years in, the surface is still perfect — no cracks, no dusting, no excuses.",
    name: "Mr. Suresh M.", role: "Plant Manager, Suriyan Mark",
  },
  {
    quote:
      "From foundation to handover, their weekly reporting kept us in full control. Zero surprises, just progress.",
    name: "Mr. Karthik R.", role: "Managing Director, KR Gases Pvt. Ltd.",
  },
  {
    quote:
      "We've built three projects with KP across two cities. Same quality, same discipline every time. That's rare in this industry.",
    name: "Mr. Senthil P.", role: "Director, SR Craft",
  },
];

export const faqs = [
  { q: "What types of projects do you take on?", a: "Residential, commercial, industrial, healthcare, steel-structure and turnkey infrastructure across South India. Project sizes range from G+3 apartments to 5-acre industrial campuses." },
  { q: "How do you guarantee on-time delivery?", a: "Every project gets a critical-path master schedule with weekly milestone reviews. Procurement is sequenced months ahead so materials are never the bottleneck." },
  { q: "Do you handle design as well as construction?", a: "Yes. Our turnkey track covers architectural, structural and MEP design through to handover under a single contract." },
  { q: "What about safety standards?", a: "We operate to IS 45001-aligned EHS protocols with on-site safety officers, daily toolbox talks and zero-tolerance for unsafe practice." },
  { q: "How do I request a quote?", a: "Share your site location, scope and timeline through the contact form. We respond within one business day with a scoped proposal." },
];

export const posts = [
  { slug: "industrial-construction-costs-2026", title: "What Drives Industrial Construction Costs in 2026", category: "Industry", readTime: "6 min", excerpt: "Steel, cement, labour, compliance — a cost breakdown that helps owners budget realistically." },
  { slug: "peb-vs-rcc", title: "PEB or RCC: Choosing the Right Structural System", category: "Engineering", readTime: "8 min", excerpt: "When pre-engineered steel beats concrete — and when it doesn't. A decision framework." },
  { slug: "hospital-construction-timeline", title: "Anatomy of a Hospital Construction Timeline", category: "Healthcare", readTime: "9 min", excerpt: "From feasibility to NABH-ready handover — how 150,000 sqft of healthcare gets built." },
];
