import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { ProjectController } from "@/controllers/projectController";
import { ServiceController } from "@/controllers/serviceController";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/about", "/services", "/projects", "/case-studies", "/contact", "/blog"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const projects = ProjectController.getSlugs().map(({ slug }) => ({
    url: `${siteConfig.url}/projects/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  const services = ServiceController.getAll().map((s) => ({
    url: `${siteConfig.url}/services/${s.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...services, ...projects];
}
