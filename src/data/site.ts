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
  /** Optional source repository. When set, the title links here with an arrow. */
  repo?: string;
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
  name: "Sai Puneeth Balaji",
  tagline: "Building things that think.",

  /** Used for <title>, social previews, and the page description. */
  description:
    "Personal Portfolio of Sai Puneeth Balaji, upcoming AI Engineer. I am currently learning things related to Generative AI, Deep Learning, LLMs and related fields.",

  links: {
    github: "https://github.com/sparks-2204",
    linkedin: "https://www.linkedin.com/in/sai-puneeth-balaji/",
    email: "saipuneethbalaji@gmail.com",
  },

  /** A placeholder resume PDF is included at public/resume.pdf — replace it. */
  resume: {
    show: true,
    href: "/Sai_Puneeth_Resume__Nov_26.pdf",
    label: "Résumé",
  },

  projects: [
    {
      title: "Self Supervised Contrastive Learning for Brain Tumor Classification",
      description:
        "Academic Project by a team of 3. Used Contrastive Learning with Domain Specific Augmentations for Brain Tumor MRI Classification. Implemented custom MRI-specific data augmentation techniques, including Gaussian noise, Gaussian blur, affine transformations, and modality-aware intensity variations to preserve medically relevant features.",
      stack: ["Python", "Pytorch", "Kaggle Datasets"],
    },
    {
      title: "Smart Flood Adaptive Bridge System for Disaster Response",
      description:
        "Developed an IoT-enabled smart bridge system using ultrasonic sensors and servo motors to detect rising water levels and autonomously adjust bridge elevation, with YOLOv8-based safety verification. Built a real-time monitoring and notification pipeline using Node.js, Twilio API, and ThingSpeak dashboards for automated alerts and remote system visualization.",
      stack: ["IoT", "YOLOv8", "Node.js", "Twilio API", "ThingSpeak"],
    },
    {
      title: "GovNav - Unified Government Notification Platform",
      description:
        "Developed a full-stack web application to centralize and categorize government notifications from multiple official websites, improving accessibility and discoverability. Built web scraping pipelines using Playwright with robots.txt compliance and rate-limiting.",
      stack: ["React.js", "Express.js", "MongoDB", "Mongoose", "Playwright", "Google Generative AI"],
      repo: "https://github.com/sparks-2204/GovNav",
    },
    {
      title: "TripTrek - Travel Itinerary Planner",
      description:
        "Designed and developed an intelligent Travel Planning Web App using the Streamlit framework with seamless integration of Generative AI capabilities powered by PALM's Chat-Bison-001 Model. Conducted thorough investigations and fine-tuning of AI models to ensure accurate and user-focused outputs.",
      stack: ["Python", "Streamlit", "Google Generative AI"],
    },
  ] satisfies Project[],

  experience: [
    {
      role: "Digital Specialist Engineer Trainee",
      organization: "Infosys Limited, Mysore",
      period: "August 2026 - Present",
      description:
        "Currently undergoing training in AI Engineering and learning AI Tools, Frameworks, Agentic AI Development to drive growth and scale systems as a Forward Deployed Engineer.",
    },
    {
      role: "Intern",
      organization: "SmartInternz x Google Cloud (Collab.)",
      period: "June 2024 - August 2024",
      description:
        "Learned to build advanced Generative AI applications using Gemini and Streamlit, focusing on creating interactive and user-friendly AI-driven web tools. Gained hands-on experience in integrating AI capabilities into dynamic web environments. Developed the TripTrek application as a part of this internship",
    },
  ] satisfies Experience[],

  /** Two or three sentences. Plain text. */
  about:
    "Hello! I recently graduated from Bachelor in Technology at Vellore Institute of Technology, Chennai in the field of Computer Science and Engineering. I mostly dabbled in Web Development during my university days, but right now, I am mostly learning Deep Learning, AI Engineering, Machine Learning Systems. I enjoy exploring new technologies, passionate about problem solving and building meaningful solutions. I'm always eager to learn, improve my skills and take on new challenges.",

  skills: [
    { label: "Programming Languages", items: ["Python", "C++", "Java", "SQL"] },
    {label: "Backend and Web Development", items: ["FastAPI", "NodeJS", "ExpressJS", "REST APIs", "Streamlit"]},
    {label: "AI/ML", items: ["Machine Learning", "LLMs", "LangChain", "LangGraph", "RAG", "Agentic AI", "PyTorch (Currently Learning)"]},
    { label: "Tools & Technologies", items: ["MongoDB", "Git", "GitHub", "GitLab", "Postman", "Bruno", "Agentic Coding Tools (Codex, Opencode etc.)"] },
    {label: "Coursework", items: ["Data Structures & Algorithms", "Database Management Systems", "Object Oriented Programming", "Computer Networks", "Operating Systems", "Software Engineering"]}
  ],

  contactIntro:
    "Have a question, a role, or a project worth building? Email is the fastest way to reach me.",

  blogIntro:
    "Notes on building for the web, the tools I use, and the things I learn along the way.",

  footerNote: "\"Per Aspera Ad Astra\"",
};

export type Site = typeof site;
