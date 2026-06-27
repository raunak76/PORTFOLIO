// ============================================================
// SINGLE SOURCE OF TRUTH FOR THE ENTIRE PORTFOLIO
// Update content here only — every component reads from this file.
// ============================================================

// ---------- Types ----------
export type IconName =
  | "Code2"
  | "Sparkles"
  | "Rocket"
  | "GraduationCap"
  | "Briefcase"
  | "Github"
  | "Linkedin"
  | "Mail"
  | "Phone";

export type TimelineTag = "Education" | "Internship" | "Startup";

export type Project = {
  id: string;
  name: string;
  status: "Live" | "In Development";
  featured?: boolean;
  description: string;
  tech: string[];
  features?: string[];
  link: string;
};

export type TimelineItem = {
  icon: IconName;
  tag: TimelineTag;
  title: string;
  subtitle?: string;
  org?: string;
  period?: string;
  description?: string;
  points?: string[];
};

// ---------- Personal Info ----------
export const owner = {
  name: "Raunak Kumar",
  firstName: "Raunak",
  title: "Full Stack Developer · AI/ML Student · SaaS Builder",
  location: "Surat, Gujarat, India",
  tagline: "Building modern web experiences & AI-powered solutions.",
  email: "graunak919@gmail.com",
  phone: "+91 9060436992",
  github: "https://github.com/raunak76",
  linkedin: "https://www.linkedin.com/in/raunak-kumar-861756368",
  resume: "/__l5e/assets-v1/d0eb477f-daae-4baf-82fd-ff2c5c1a23b0/Raunak_Kumar_Resume.pdf",
  availability: "Available for freelance & internships",
  copyrightYear: 2026,
};

// ---------- Hero ----------
export const hero = {
  typingWords: ["modern web apps.", "AI-powered tools.", "SaaS products.", "delightful UI."],
  description:
    "Full Stack Developer & AI/ML student crafting products with care, speed and detail.",
  ctas: {
    primary: { label: "View My Projects", href: "#projects" },
    secondary: { label: "Download Resume", href: "/resume", isResume: true },
    tertiary: { label: "Contact Me", href: "#contact" },
  },
  featured: {
    id: "pgable",
    badge: "Featured · Currently Building",
    title: "PGable — SaaS for PG Owners & Students",
    description:
      "Role-based dashboards, QR payments, rent & room management, meal & complaint flows, analytics and subscription billing — all in one beautifully designed platform.",
    tech: ["React", "Node.js", "PostgreSQL", "Clerk", "Tailwind"],
    href: "#projects",
    domain: "pgable.app",
    metrics: [
      ["Occupancy", "92%"],
      ["MRR", "₹1.4L"],
      ["Active rooms", "248"],
      ["Pending dues", "₹12,500"],
    ] as [string, string][],
  },
};

// ---------- About ----------
export const about = {
  eyebrow: "About",
  title: "Crafting products with care, speed and detail.",
  paragraphs: [
    "I'm Raunak Kumar, a passionate Full Stack Developer and B.Tech AI & ML student. I love building modern, responsive and high-performance web applications that solve real-world problems.",
    "I've worked as a Web Development Intern shipping production-ready websites, and I'm currently building PGable — a complete SaaS platform for PG owners and students.",
    "My mission: become a great Software Engineer while building products that impact millions.",
  ],
  cards: [
    { icon: "Code2" as IconName, title: "Full Stack Developer", body: "React, Node, PostgreSQL — end-to-end product work." },
    { icon: "Sparkles" as IconName, title: "AI/ML Student", body: "B.Tech in AI & ML at P. P. Savani University." },
    { icon: "Rocket" as IconName, title: "SaaS Builder", body: "Currently building PGable — a PG management platform." },
    { icon: "GraduationCap" as IconName, title: "Freelancer & Intern", body: "Shipping responsive, performant client websites." },
  ],
};

// ---------- Skills ----------
export const skills: Record<string, string[]> = {
  Frontend: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js"],
  Database: ["PostgreSQL", "Neon DB"],
  Auth: ["Clerk Auth"],
  Languages: ["JavaScript", "Python", "C"],
  Tools: ["Git", "GitHub", "VS Code", "Figma", "Canva", "Vercel", "Netlify", "Lovable"],
};

// ---------- Projects ----------
export const projects: Project[] = [
  {
    id: "pgable",
    name: "PGable",
    status: "In Development",
    featured: true,
    description:
      "A complete PG management SaaS with role-based dashboards, QR payments, room & rent management, analytics and subscription plans.",
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind", "Clerk"],
    features: [
      "Student Dashboard",
      "PG Owner Dashboard",
      "Room Management",
      "Rent Management",
      "QR Payments",
      "Complaint Management",
      "Meal Management",
      "Broadcast Notifications",
      "Analytics Dashboard",
      "Role Based Auth",
      "Subscription Plans",
    ],
    link: "#",
  },
  {
    id: "diva",
    name: "Diva Salon",
    status: "Live",
    description:
      "A premium salon website with elegant UI, service showcase, responsive layout and appointment-focused design.",
    tech: ["React", "Tailwind", "Vercel"],
    link: "https://diva-salon-blush.vercel.app",
  },
  {
    id: "bajaj",
    name: "Bajaj Light & Glass Store",
    status: "Live",
    description:
      "Professional business website for a lighting & glass store featuring modern product showcase and optimized UX.",
    tech: ["React", "Tailwind", "Vercel"],
    link: "https://bajaj-light-glass-store.vercel.app",
  },
];

// ---------- Journey (Education + Experience) ----------
export const journey = {
  eyebrow: "Journey",
  title: "My education, experience & growth.",
  items: [
    {
      icon: "GraduationCap",
      tag: "Education",
      title: "CBSE Class 12",
      subtitle: "Higher Secondary Education",
      org: "CBSE Board",
      description:
        "Built a strong foundation in Mathematics, Physics and Computer Science — sparking my passion for technology and software development.",
    },
    {
      icon: "GraduationCap",
      tag: "Education",
      title: "Bachelor of Technology (B.Tech)",
      subtitle: "Artificial Intelligence & Machine Learning",
      org: "P. P. Savani University, Surat",
      period: "2025 – 2029 (Expected)",
      description:
        "Currently pursuing B.Tech in AI & ML while continuously sharpening Full Stack Development skills and shipping real-world projects.",
    },
    {
      icon: "Briefcase",
      tag: "Internship",
      title: "Web Development Internship",
      subtitle: "Frontend & UI Engineering",
      description:
        "Built responsive websites, collaborated with cross-functional teams, improved UI/UX and contributed to live client projects.",
      points: [
        "Developed responsive business websites for real clients",
        "Improved UI/UX across production projects",
        "Optimized website performance & accessibility",
      ],
    },
    {
      icon: "Rocket",
      tag: "Startup",
      title: "Founder & Developer — PGable",
      subtitle: "SaaS Platform for PG Owners & Students",
      period: "2026 – Present",
      description:
        "Building PGable, a modern SaaS platform powering PG operations end-to-end.",
      points: [
        "Room & Student Management",
        "QR Payments & Subscription Plans",
        "Analytics Dashboard & Complaints",
        "Role-Based Authentication",
      ],
    },
  ] as TimelineItem[],
};

// ---------- Achievements ----------
export const achievements: { title: string; description: string }[] = [
  // Add achievements here, e.g. { title: "...", description: "..." }
];

// ---------- Social Links ----------
export const socialLinks = [
  { label: "GitHub", icon: "Github" as IconName, href: owner.github, external: true },
  { label: "LinkedIn", icon: "Linkedin" as IconName, href: owner.linkedin, external: true },
  { label: "Email", icon: "Mail" as IconName, href: `mailto:${owner.email}` },
  { label: "Phone", icon: "Phone" as IconName, href: `tel:${owner.phone.replace(/\s/g, "")}` },
];

// ---------- Contact Section ----------
export const contact = {
  eyebrow: "Contact",
  title: "Let's build something great.",
  description: "Have a project, role or idea in mind? I'd love to hear about it.",
  links: [
    { icon: "Mail" as IconName, label: "Email", value: owner.email, href: `mailto:${owner.email}` },
    { icon: "Phone" as IconName, label: "Phone", value: owner.phone, href: `tel:${owner.phone.replace(/\s/g, "")}` },
    { icon: "Linkedin" as IconName, label: "LinkedIn", value: "Connect", href: owner.linkedin },
    { icon: "Github" as IconName, label: "GitHub", value: "Follow", href: owner.github },
  ],
};

// ---------- Navbar ----------
export const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#pgable", label: "PGable" },
  { href: "#contact", label: "Contact" },
];

// ---------- Footer ----------
export const footer = {
  brandRole: "Full Stack Developer · AI/ML",
  quickLinks: [
    { label: "GitHub", icon: "Github" as IconName, href: owner.github, external: true },
    { label: "LinkedIn", icon: "Linkedin" as IconName, href: owner.linkedin, external: true },
    { label: "Email", icon: "Mail" as IconName, href: `mailto:${owner.email}` },
    { label: "Phone", icon: "Phone" as IconName, href: `tel:${owner.phone.replace(/\s/g, "")}` },
  ],
};

// ---------- Icon Resolver ----------
import {
  Code2,
  Sparkles,
  Rocket,
  GraduationCap,
  Briefcase,
  Github,
  Linkedin,
  Mail,
  Phone,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<IconName, LucideIcon> = {
  Code2,
  Sparkles,
  Rocket,
  GraduationCap,
  Briefcase,
  Github,
  Linkedin,
  Mail,
  Phone,
};
