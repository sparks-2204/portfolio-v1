/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EDIT ME
 *  Every piece of copy and every link on the site lives in this file.
 *  Search for "Your Name", "Project One", and "Your University" to get started.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type Project = {
  /** Shown as the card heading. */
  title: string;
  /** One sentence. Keep it concrete. */
  description: string;
  /** Tech stack tags, rendered in monospace. */
  stack: string[];
  /** Source repository. The project title links here. */
  repo: string;
  /** Optional live demo. Remove the line to hide it. */
  demo?: string;
};

export type Experience = {
  /** Job title or role. */
  role: string;
  /** Company, lab, or organization. Include a location if helpful. */
  organization: string;
  /** Shown in the left column on desktop: "Summer 2026", "2025 — Present", etc. */
  period: string;
  /** One or two sentences about what you did. */
  description: string;
};

export const site = {
  name: "Your Name",
  tagline: "CS student building things for the web.",

  /** Used for <title>, social previews, and the page description. */
  description:
    "Portfolio of Your Name, a computer science student building things for the web.",

  links: {
    github: "https://github.com/yourusername",
    linkedin: "https://www.linkedin.com/in/yourname",
    email: "you@example.com",
  },

  /** A placeholder resume PDF is included at public/resume.pdf — replace it. */
  resume: {
    show: true,
    href: "/resume.pdf",
    label: "Résumé",
  },

  projects: [
    {
      title: "Project One",
      description:
        "A course planner that turns a degree checklist into a drag-and-drop semester plan.",
      stack: ["TypeScript", "React", "Postgres"],
      repo: "https://github.com/yourusername/project-one",
      demo: "https://project-one.example.com",
    },
    {
      title: "Project Two",
      description:
        "A command-line tool that reads a messy git history and writes a week-by-week changelog.",
      stack: ["Python", "Git"],
      repo: "https://github.com/yourusername/project-two",
    },
    {
      title: "Project Three",
      description:
        "A browser extension that swaps the new-tab page for a single, quiet to-do list.",
      stack: ["TypeScript", "Svelte", "Chrome APIs"],
      repo: "https://github.com/yourusername/project-three",
      demo: "https://project-three.example.com",
    },
  ] satisfies Project[],

  experience: [
    {
      role: "Software Engineering Intern",
      organization: "Company Name, City",
      period: "Summer 2026",
      description:
        "Built an internal reporting tool that cut a weekly manual process down to a single click, working across the API and frontend.",
    },
    {
      role: "Teaching Assistant, Data Structures",
      organization: "Your University",
      period: "2025 - Present",
      description:
        "Run weekly office hours and grade assignments for a 200-person course, with a focus on recursion and complexity analysis.",
    },
    {
      role: "Open Source Contributor",
      organization: "Project Name",
      period: "2024 - Present",
      description:
        "Contribute accessibility fixes and documentation to an open-source component library used by student projects on campus.",
    },
  ] satisfies Experience[],

  /** Two or three sentences. Plain text. */
  about:
    "I'm a computer science student at Your University, where I mostly build for the web and tinker with developer tools. I care about small, well-made interfaces and the unglamorous work that makes them reliable. Right now I'm looking for an internship where I can learn from people who care about that too.",

  skills: [
    { label: "Languages", items: ["TypeScript", "Python", "C", "SQL"] },
    { label: "Tools", items: ["React", "Node.js", "Postgres", "Git", "Linux"] },
  ],

  contactIntro:
    "Have a question, a role, or a project worth building? Email is the fastest way to reach me.",

  blogIntro:
    "Notes on building for the web, the tools I use, and the things I learn along the way.",

  footerNote: "Built with Astro and Tailwind CSS",
};

export type Site = typeof site;
