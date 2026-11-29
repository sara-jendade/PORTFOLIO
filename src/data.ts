/**
 * Every piece of editable content on the site lives here.
 * Change a value in this file and it updates across all four pages.
 */

export type ProjectCategory = "Design" | "Web";

export type ToolIconName =
  | "figma"
  | "palette"
  | "pen"
  | "sparkles"
  | "code"
  | "hash"
  | "wind"
  | "braces"
  | "git"
  | "github";

export type PreviewPattern =
  "arc" | "grid" | "dots" | "bars" | "lines" | "blocks";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  tags: string[];
  repo: string;
  meta: string;
  featured: boolean;
  preview: {
    from: string;
    to: string;
    accent: string;
    glyph: string;
    pattern: PreviewPattern;
  };
}

export interface Tool {
  name: string;
  icon: ToolIconName;
  mark: string;
  gradient: string;
}

export interface StoryStep {
  era: string;
  title: string;
  text: string;
}

export interface ProcessStep {
  title: string;
  text: string;
}

export interface SeoContent {
  title: string;
  description: string;
}

/** Personal information — edit once, used everywhere. */
export const site = {
  name: "Sara Jendade",
  monogram: "SJ",
  role: "Graphic Designer & Front-End Developer",
  tagline: "I design digital experiences that inspire & connect",
  status: "Available for projects",
  location: {
    base: "Based in Morocco",
    detail: "Working worldwide",
  },
  email: "sarajendade@gmail.com",
  github: "https://github.com/sara-jendade",
  linkedin: "https://www.linkedin.com/in/sara-jendade",
  heroBio:
    "Creative professional specialized in graphic design and visual identity, and founder of AYAR, a fashion project built on simplicity, uniqueness and refined luxury.",
  aboutBio:
    "I turn ideas into clear, impactful designs that reflect a brand's identity. I work with a balance of creativity and discipline, with a strong focus on communication and on understanding client and audience needs. I'm currently studying development at YouCode Maroc (UM6P), which lets me bring design and code together.",
  education: "YouCode Maroc (UM6P)",
  signature: "Sara Jendade",
} as const;

export const siteUrl = "https://sarajendade.com";

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

/** The full project archive. `featured` controls the three cards on the home page. */
export const projects: Project[] = [
  {
    id: "ayar",
    title: "AYAR",
    category: "Design",
    categoryLabel: "Branding / Fashion Design",
    description:
      "Fashion brand and visual identity project I founded at 16, built on simplicity, uniqueness and refined luxury.",
    tags: ["Branding", "Visual Identity", "Fashion Design"],
    repo: "https://github.com/sara-jendade",
    meta: "Visual Identity",
    featured: true,
    preview: {
      from: "#2a0f14",
      to: "#8a2335",
      accent: "#e6bfa6",
      glyph: "A",
      pattern: "arc",
    },
  },
  {
    id: "tachkila-v2",
    title: "Tachkila V2",
    category: "Web",
    categoryLabel: "Web App / Football",
    description:
      "Responsive football team management web app with a 4-4-2 tactical lineup, player management and match score tracking.",
    tags: ["HTML5", "Tailwind CSS", "CSS Grid", "JavaScript"],
    repo: "https://github.com/sara-jendade/Tachkila-Composition-d-quipe-V2",
    meta: "Web App",
    featured: true,
    preview: {
      from: "#141a1e",
      to: "#6c2635",
      accent: "#d9b8a0",
      glyph: "4-4-2",
      pattern: "grid",
    },
  },
  {
    id: "tachkila",
    title: "Tachkila",
    category: "Web",
    categoryLabel: "Interactive / Football",
    description:
      "Interactive football team builder in 4-4-2 built with HTML, Tailwind CSS, CSS Grid and JavaScript DOM.",
    tags: ["HTML", "Tailwind CSS", "CSS Grid", "JavaScript DOM"],
    repo: "https://github.com/sara-jendade/Tachkila-Composition-d-quipe",
    meta: "Web App",
    featured: true,
    preview: {
      from: "#1d1116",
      to: "#722636",
      accent: "#efc9ae",
      glyph: "11",
      pattern: "dots",
    },
  },
  {
    id: "elections-management",
    title: "Elections Management",
    category: "Web",
    categoryLabel: "App / Data",
    description:
      "App to manage an electoral campaign — candidate lists, votes and detailed statistics — designed for Morocco.",
    tags: ["JavaScript"],
    repo: "https://github.com/sara-jendade/Gestion-des-lections-et-Listes-lectorales-au-Maroc",
    meta: "Application",
    featured: false,
    preview: {
      from: "#171325",
      to: "#5a2540",
      accent: "#d7b6af",
      glyph: "✓",
      pattern: "bars",
    },
  },
  {
    id: "devscope",
    title: "DevScope",
    category: "Web",
    categoryLabel: "Web / Developer Tools",
    description:
      "A developer-focused web project exploring clean structure, readable interfaces and practical front-end patterns.",
    tags: ["HTML"],
    repo: "https://github.com/sara-jendade/DevScope",
    meta: "Web Project",
    featured: false,
    preview: {
      from: "#0f1b1e",
      to: "#4a2c3e",
      accent: "#c9b6c6",
      glyph: "</>",
      pattern: "lines",
    },
  },
  {
    id: "saas-youcode",
    title: "SaaS YouCode",
    category: "Web",
    categoryLabel: "Web / SaaS",
    description:
      "A SaaS-style interface project built at YouCode, focused on interactive behaviour and JavaScript logic.",
    tags: ["JavaScript"],
    repo: "https://github.com/sara-jendade/saas-youcode",
    meta: "Web Project",
    featured: false,
    preview: {
      from: "#1a121c",
      to: "#5a1620",
      accent: "#e2b79f",
      glyph: "S",
      pattern: "blocks",
    },
  },
  {
    id: "front-end-html",
    title: "Front-End HTML",
    category: "Web",
    categoryLabel: "Learning / Foundations",
    description:
      "My first front-end project at YouCode, about HTML fundamentals, semantic tags and best practices.",
    tags: ["HTML"],
    repo: "https://github.com/sara-jendade/Front-End-HTML",
    meta: "Foundations",
    featured: false,
    preview: {
      from: "#201316",
      to: "#74404a",
      accent: "#f0cbb4",
      glyph: "<>",
      pattern: "grid",
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const tools: Tool[] = [
  {
    name: "Figma",
    icon: "figma",
    mark: "F",
    gradient: "from-[#7d2b3a] to-[#3c1219]",
  },
  {
    name: "Photoshop",
    icon: "palette",
    mark: "Ps",
    gradient: "from-[#254a52] to-[#141f2a]",
  },
  {
    name: "Illustrator",
    icon: "pen",
    mark: "Ai",
    gradient: "from-[#6b4a22] to-[#2d1e13]",
  },
  {
    name: "Canva",
    icon: "sparkles",
    mark: "C",
    gradient: "from-[#2a5064] to-[#15202d]",
  },
  {
    name: "HTML5",
    icon: "code",
    mark: "5",
    gradient: "from-[#71382a] to-[#2d1714]",
  },
  {
    name: "CSS",
    icon: "hash",
    mark: "#",
    gradient: "from-[#2d4573] to-[#161d36]",
  },
  {
    name: "Tailwind CSS",
    icon: "wind",
    mark: "~",
    gradient: "from-[#2b5a66] to-[#152c33]",
  },
  {
    name: "JavaScript",
    icon: "braces",
    mark: "JS",
    gradient: "from-[#6b6022] to-[#2a2611]",
  },
  {
    name: "Git",
    icon: "git",
    mark: "G",
    gradient: "from-[#713b2c] to-[#2b1712]",
  },
  {
    name: "GitHub",
    icon: "github",
    mark: "GH",
    gradient: "from-[#46334c] to-[#1c1420]",
  },
];

/** Concatenated, the `text` fields reproduce the About bio story verbatim. */
export const storySteps: StoryStep[] = [
  {
    era: "Aug 2025 - Oct 2026",
    title: "NKOON by Cultur.Ed",
    text: "Participated in an UM6P cultural and artistic learning program at Khouribga and Benguerir, developing communication, creativity, teamwork and critical thinking through collaborative real-world projects.",
  },
  {
    era: "Jul 2026 - Oct 2026",
    title: "Graphic Designer · DCG Marrakech",
    text: "Worked part-time for a DEF CON Group as the graphic designer, shaping the visual identity, social media content and event collateral while supporting webinars and cybersecurity community initiatives.",
  },
  {
    era: "Oct 2026 - Present",
    title: "Student · YouCode Maroc",
    text: "Currently studying full-time in Safi, combining front-end development, design and creative problem-solving while building a strong foundation for digital products.",
  },
  {
    era: "Sep 2026 - Present",
    title: "Université Sultan Moulay Slimane",
    text: "Pursuing a Licence in Physical Sciences, expanding my analytical and scientific foundations alongside my design and development studies.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Discover",
    text: "I listen, ask questions and learn the story behind the brand and its audience.",
  },
  {
    title: "Define",
    text: "I turn research into a clear direction, tone and visual strategy.",
  },
  {
    title: "Design",
    text: "I explore, refine and craft details until every element feels intentional.",
  },
  {
    title: "Develop",
    text: "I translate design into responsive, accessible and maintainable interfaces.",
  },
  {
    title: "Deliver",
    text: "I polish, test and hand off work that is ready to live in the world.",
  },
];

export const marqueeKeywords = [
  "UI Design",
  "Branding",
  "Front-End",
  "Visual Identity",
  "Fashion",
];

export const seo: Record<string, SeoContent> = {
  "/": {
    title: "Sara Jendade — Graphic Designer & Front-End Developer",
    description:
      "I design digital experiences that inspire & connect. Explore the portfolio of Sara Jendade, a designer and front-end developer based in Morocco.",
  },
  "/projects": {
    title: "Projects — Sara Jendade",
    description:
      "Selected work by Sara Jendade: AYAR visual identity, Tachkila football apps, elections management and front-end experiments.",
  },
  "/about": {
    title: "About — Sara Jendade",
    description:
      "The story, process and tools behind Sara Jendade — a graphic designer and front-end developer studying at YouCode Maroc (UM6P).",
  },
  "/contact": {
    title: "Contact — Sara Jendade",
    description:
      "Open for new projects. Get in touch with Sara Jendade via email, GitHub or LinkedIn.",
  },
};
