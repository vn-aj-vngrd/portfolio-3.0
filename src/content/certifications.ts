type Certification = {
  title: string;
  issuer: string;
  kind: string;
  featured?: boolean;
  href?: string;
  /** Official badge art in public/certificates, shown on the featured card. */
  badge?: string;
};

export const certifications: readonly Certification[] = [
  {
    title: "Claude Certified Architect – Foundations",
    issuer: "Anthropic",
    kind: "Certification · Dec 2026",
    featured: true,
    href: "https://www.credly.com/badges/3f2a52e3-d3b5-43e7-85af-65a5af2dc94b",
    badge: "/certificates/claude-certified-architect-foundations.png",
  },
  {
    title: "Bachelor of Science in Information Technology",
    issuer: "University of San Carlos, Talamban Campus",
    kind: "Degree · Graduated 2024",
  },
  {
    title: "Building with the Claude API",
    issuer: "Anthropic Education",
    kind: "AI engineering · Dec 2026",
    href: "https://academy.claude.com/verify/c18d4577b48bf114347622592ec6f890",
  },
  {
    title: "Introduction to Model Context Protocol",
    issuer: "Anthropic Education",
    kind: "AI engineering · Dec 2026",
    href: "https://academy.claude.com/verify/92488f1b29fefe0aabbcae1517deaa94",
  },
  {
    title: "Claude Code in Action",
    issuer: "Anthropic Education",
    kind: "AI engineering · Dec 2026",
    href: "https://academy.claude.com/verify/d91ac776496d32bc1f3ab11f0ae5f66c",
  },
  {
    title: "Introduction to agent skills",
    issuer: "Anthropic Education",
    kind: "AI engineering · Nov 2026",
    href: "https://academy.claude.com/verify/44124d5a0d2d07f0c79b41a82290fe99",
  },
  {
    title: "Hackfest 2024: Fusion Finalist",
    issuer: "Google Developer Student Club",
    kind: "Recognition · 2024",
  },
  {
    title: "Full Scale Internship - Certificate of Completion",
    issuer: "Full Scale",
    kind: "Internship · 489 hours · Jan 2024",
    href: "/certificates/fs-coc.pdf",
  },
  {
    title: "GDSC San Carlos - Certificate of Membership",
    issuer: "GDSC San Carlos",
    kind: "Community · 2022–2023",
    href: "/certificates/gdsc-san-carlos.pdf",
  },
  {
    title: "Software Testing in a Nutshell",
    issuer: "University of San Carlos",
    kind: "Quality engineering · Mar 2023",
    href: "/certificates/software-testing-in-a-nutshell.jpg",
  },
  {
    title: "Startup Summit 2022",
    issuer: "BYTE: Building Young Tech Entrepreneurs",
    kind: "Entrepreneurship · 2022",
    href: "/certificates/startup-summit.jpg",
  },
  {
    title: "Sumo-mBot Robotics",
    issuer: "DEVCON Kids Code Camp, Cebu Chapter",
    kind: "Robotics · Mar 2023",
    href: "/certificates/sumo-mBot-robotics.jpg",
  },
  {
    title: "MYT Internship - Certificate of Completion",
    issuer: "MYT SoftDev Solutions Inc.",
    kind: "Internship · Dec 2022",
    href: "/certificates/myt-certificate-of-completion.jpg",
  },
  {
    title: "MYT Internship - Outstanding Intern Award",
    issuer: "MYT SoftDev Solutions Inc.",
    kind: "Award · Dec 2022",
    href: "/certificates/myt-outstanding-intern-award.jpg",
  },
  {
    title: "Getting Grounded on Analytics",
    issuer: "Development Academy of the Philippines",
    kind: "Analytics · Oct 2021",
  },
] as const;

const featured = certifications.find((item) => item.featured);
if (!featured?.href) throw new Error("Missing featured certification");

/** The headline certification: intro, résumé, hiring brief, and JSON-LD read it. */
export const featuredCertification = { ...featured, href: featured.href };
