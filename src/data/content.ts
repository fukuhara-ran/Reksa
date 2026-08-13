import { InfinityIcon } from "@phosphor-icons/react";
import type { Project, StackCategory, Stat, SocialLink, TimelineEntry } from "./types";

export const techMarquee: string[] = [
  "Node.js",
  "React",
  "Next.js",
  "Laravel",
  "TypeScript",
  "PHP",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Docker",
  "Redis",
  "Tailwind CSS",
];

export const projects: Project[] = [
  {
    tag: "SaaS / 2026",
    title: "HRIS Feature",
    description:
      "Customized HR management features for a SaaS platform.",
  },
  {
    tag: "Web App / 2026",
    title: "LMS AI",
    description: "An AI-powered learning management system for retrieving and processing AI-generated data.",
  },
  {
    tag: "ERP Feature / 2026",
    title: "Purchase Requisition System",
    description:
      "A material and spare parts purchase requisition feature along with master data structure and supplier-based pricing system.",
  },
  {
    tag: "Web App / 2025",
    title: "Sistem Informasi Akademik IAIT Pacitan",
    description:
      "A centralized platform to streamline the management of all academic activities.",
  },
];

export const stack: StackCategory[] = [
  { name: "Frontend", items: ["React / Next.js", "Blade", "TypeScript", "PHP", "Tailwind CSS"] },
  { name: "Backend", items: ["Node.js", "Laravel", "PHP", "PostgreSQL", "MySQL"] },
  { name: "Infra", items: ["Docker", "Vercel", "GitHub Actions"] },
  { name: "Practices", items: ["REST", "CI/CD"] },
];

export const stats: Stat[] = [
  { value: "1+", label: "Years experience" },
  { value: "3+", label: "Projects shipped" },
  { value: "1k+", label: "Users served" },
  { value: InfinityIcon, label: "Glass of coffee" },
];

export const timeline: TimelineEntry[] = [
  {
    period: "Apr 2026 - Present",
    role: "Backend Developer",
    company: "PT. Git Solution",
    description:
      "Developing custom user-requested features while optimizing application performance for enhanced server efficiency and reduced operational overhead.",
  },
  {
    period: "Okt 2025 - Apr 2026",
    role: "Fullstack Developer Intern",
    company: "PT. Git Solution",
    description:
      "Designing structured national curriculum modules and a system for retrieving and processing AI-generated data.",
  },
  {
    period: "Jul 2025 - Des 2025",
    role: "Junior Fullstack Developer",
    company: "Kalikode",
    description:
      "Developing lecturer, student, attendance, and course type management features, alongside designing academic information data structures.",
  },
];

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/fukuhara-ran" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/reksa-panduasa-b8ba122bb/" },
  { label: "Email", href: "mailto:officialreksapanduasa@gmail.com" },
];

export const email = "officialreksapanduasa@gmail.com";
