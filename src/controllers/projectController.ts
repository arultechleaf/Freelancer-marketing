import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

export const ProjectController = {
  getAll(): Project[] {
    return [...projects].sort((a, b) => b.year - a.year);
  },
  getFeatured(limit = 4): Project[] {
    return this.getAll().filter((p) => p.featured).slice(0, limit);
  },
  getBySlug(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
  },
  getCaseStudies(): Project[] {
    return projects.filter((p) => p.results && p.results.length > 0);
  },
  getCategories(): string[] {
    return Array.from(new Set(projects.map((p) => p.category)));
  },
  getSlugs(): { slug: string }[] {
    return projects.map((p) => ({ slug: p.slug }));
  },
};
