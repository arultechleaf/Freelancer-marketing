import type { Metadata } from "next";
import { ProjectController } from "@/controllers/projectController";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectGrid from "@/components/projects/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Arvex Technology projects: HRMS, CCTV camera analytics, stock management, Web3 wallet and commercial apps.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <section className="section page-header">
      <Container>
        <SectionTitle eyebrow="Portfolio" title="All projects" as="h1" />
        <ProjectGrid projects={ProjectController.getAll()} />
      </Container>
    </section>
  );
}
