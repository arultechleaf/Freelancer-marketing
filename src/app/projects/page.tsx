import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ProjectController } from "@/controllers/projectController";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectGrid from "@/components/projects/ProjectGrid";

export const metadata: Metadata = pageMetadata({
  title: "Arvex Technologies | Projects",
  description: "Arvex Technologies projects: HRMS, CCTV Camera Analytics AI, Web3 wallet, stock management and commercial websites.",
  path: "/projects",
  absolute: true,
});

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
