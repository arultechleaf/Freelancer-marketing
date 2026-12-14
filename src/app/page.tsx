import { ProjectController } from "@/controllers/projectController";
import { ServiceController } from "@/controllers/serviceController";
import Hero from "@/components/home/Hero";
import TechMarquee from "@/components/home/TechMarquee";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesPreview from "@/components/home/ServicesPreview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import TechStack from "@/components/home/TechStack";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee skills={ServiceController.getSkills()} />
      <AboutPreview />
      <ServicesPreview services={ServiceController.getPreview(4)} />
      <FeaturedProjects projects={ProjectController.getFeatured()} />
      <TechStack skills={ServiceController.getSkills()} />
      <Process />
      <Testimonials items={ServiceController.getTestimonials()} />
      <CTA />
    </>
  );
}
