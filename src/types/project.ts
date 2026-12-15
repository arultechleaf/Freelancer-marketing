export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  image?: string;
  /** Optional version of the picture for the light theme. */
  imageLight?: string;
  tags: string[];
  client?: string;
  year: number;
  featured?: boolean;
  liveUrl?: string;
  results?: string[];
  /** Step-by-step "How it works" flow shown on the project page. */
  flow?: FlowStep[];
}

export interface FlowStep {
  title: string;
  text: string;
  /** Optional decision after this step: "Yes" continues down, "No" branches to the side. */
  decision?: { question: string; no: string };
}
