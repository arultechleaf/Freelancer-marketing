import Link from "next/link";
import ThemedImage from "@/components/ui/ThemedImage";
import type { Project } from "@/types/project";
import Badge from "@/components/ui/Badge";
import { tagIcons } from "@/lib/tagIcons";

const MAX_TAGS = 4;

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="card project-card">
      <div className="project-card__thumb">
        {project.image ? <ThemedImage src={project.image} srcLight={project.imageLight} alt={project.title} sizes="(max-width: 768px) 100vw, 33vw" /> : project.title.charAt(0)}
      </div>
      <div className="project-card__body">
        <Badge variant="accent">{project.category}</Badge>
        <h3 className="card__title">{project.title}</h3>
        <p className="card__text">{project.summary}</p>
        <div className="tag-list project-card__tags">
          {project.tags.slice(0, MAX_TAGS).map((t) => <Badge key={t} icon={tagIcons[t]}>{t}</Badge>)}
          {project.tags.length > MAX_TAGS && <Badge>+{project.tags.length - MAX_TAGS} more</Badge>}
        </div>
      </div>
    </Link>
  );
}
