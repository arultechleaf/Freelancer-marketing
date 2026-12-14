import type { Service } from "@/types/service";

export const services: Service[] = [
  { id: "web", title: "Web Development", icon: "code", description: "Fast, SEO-friendly websites built with Next.js.", features: ["Responsive design", "SEO", "CMS integration"], price: "From ₹15,000" },
  { id: "mobile", title: "Mobile App Development", icon: "mobile", description: "Cross-platform Android & iOS apps with smooth, native-like UX.", features: ["Android & iOS", "Custom UI", "API & database integration"], price: "From ₹40,000" },
  { id: "uiux", title: "UI / UX Design", icon: "design", description: "Clean interfaces that convert visitors into clients.", features: ["Wireframes", "Prototypes", "Design systems"], price: "From ₹10,000" },
  { id: "ecom", title: "E-commerce", icon: "cart", description: "Online stores that sell around the clock.", features: ["Payments", "Inventory", "Analytics"], price: "From ₹30,000" },
  { id: "seo", title: "SEO & Marketing", icon: "trending", description: "Get found on Google and grow traffic.", features: ["Audits", "Content strategy", "Performance"], price: "From ₹8,000/month" },
];
