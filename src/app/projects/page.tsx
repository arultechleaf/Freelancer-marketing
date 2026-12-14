import type { Metadata } from "next";
import { ProjectController } from "@/controllers/projectController";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectGrid from "@/components/projects/ProjectGrid";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <section className="section page-header">
      <Container>
        <SectionTitle eyebrow="Portfolio" title="All projects" />
        <ProjectGrid projects={ProjectController.getAll()} />
      </Container>
    </section>
  );
}
