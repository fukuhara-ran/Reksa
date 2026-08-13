export interface Project {
  tag: string;
  title: string;
  description: string;
  href?: string;
}

export interface StackCategory {
  name: string;
  items: string[];
}

export interface Stat {
  value: string | React.ElementType;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  company: string;
  description: string;
}
