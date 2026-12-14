import type { Project } from "@/types/project";
import ProjectCard from "./ProjectCard";
import Reveal from "@/components/animations/Reveal";

export default function ProjectGrid({ projects, columns = 3 }: { projects: Project[]; columns?: 3 | 4 }) {
  if (!projects.length) return <p className="empty">No projects yet.</p>;
  return (
    <div className={`grid grid--${columns}`}>
      {projects.map((p, i) => (
        <Reveal key={p.slug} delay={i * 100}><ProjectCard project={p} /></Reveal>
      ))}
    </div>
  );
}
