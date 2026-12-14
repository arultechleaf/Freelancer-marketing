import type { Project } from "@/types/project";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectGrid from "@/components/projects/ProjectGrid";
import Button from "@/components/ui/Button";

export default function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <section className="section">
      <Container>
        <SectionTitle eyebrow="Portfolio" title="Featured projects" subtitle="A few things I've built recently." />
        <ProjectGrid projects={projects} columns={4} />
        <div className="center"><Button href="/projects" variant="outline">See all projects</Button></div>
      </Container>
    </section>
  );
}
