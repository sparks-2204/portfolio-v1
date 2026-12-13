/** Section ids and labels shared by the desktop rail and mobile menu. */
export type NavSection = {
  id: string;
  label: string;
};

export const sections: NavSection[] = [
  { id: "top", label: "intro" },
  { id: "projects", label: "projects" },
  { id: "experience", label: "experience" },
  { id: "about", label: "about" },
  { id: "contact", label: "contact" },
];
