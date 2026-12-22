import type { Project } from "@/types/project";
import ProjectCard from "./ProjectCard";
import MobileSlider from "@/components/ui/MobileSlider";

export default function ProjectGrid({ projects, columns = 3 }: { projects: Project[]; columns?: 3 | 4 }) {
  if (!projects.length) return <p className="empty">No projects yet.</p>;
  return (
    <MobileSlider label="Projects" className={`mslider--cols-${columns}`}>
      {projects.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
    </MobileSlider>
  );
}
