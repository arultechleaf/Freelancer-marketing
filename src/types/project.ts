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
}
