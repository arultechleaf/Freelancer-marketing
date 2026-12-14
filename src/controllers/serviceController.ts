import { services } from "@/data/services";
import { skills } from "@/data/skills";
import { testimonials } from "@/data/testimonials";

export const ServiceController = {
  getAll: () => services,
  getPreview: (limit = 3) => services.slice(0, limit),
  getById: (id: string) => services.find((s) => s.id === id),
  getSkills: () => skills,
  getTestimonials: () => testimonials,
};
