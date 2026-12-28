import type { IconName } from "@/components/ui/Icon";
import type { TechLogoName } from "@/components/ui/TechLogo";

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  /** URL slug: /services/{id} */
  id: string;
  title: string;
  icon: IconName;
  /** One line for cards. */
  description: string;
  /** Short list shown on cards. */
  features: string[];
  price?: string;
  /** Detail page content. */
  intro: string;
  deliverables: string[];
  benefits: { title: string; text: string }[];
  tech: string[];
  idealFor: string[];
  faqs: ServiceFaq[];
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface Skill {
  name: string;
  /** Logo shown inside the icon tile. */
  logo: TechLogoName;
  /** Brand color for the icon tile. */
  color: string;
  category: "frontend" | "mobile" | "backend" | "database";
}

export interface NavItem {
  label: string;
  href: string;
  icon: IconName;
}

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
}
