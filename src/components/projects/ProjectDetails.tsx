import ThemedImage from "@/components/ui/ThemedImage";
import type { Project } from "@/types/project";
import Badge from "@/components/ui/Badge";
import { tagIcons } from "@/lib/tagIcons";
import Button from "@/components/ui/Button";

export default function ProjectDetails({ project }: { project: Project }) {
  return (
    <article className="project-details">
      <Badge variant="accent">{project.category}</Badge>
      <h1 className="page-title">{project.title}</h1>
      <p className="lead">{project.summary}</p>
      <div className="project-details__hero">
        {project.image ? <ThemedImage src={project.image} srcLight={project.imageLight} alt={project.title} sizes="860px" priority /> : project.title.charAt(0)}
      </div>
      <div className="project-details__meta">
        {project.client && <div><span>Client</span><strong>{project.client}</strong></div>}
        <div><span>Year</span><strong>{project.year}</strong></div>
        <div><span>Stack</span><div className="tag-list">{project.tags.map((t) => <Badge key={t} icon={tagIcons[t]}>{t}</Badge>)}</div></div>
      </div>
      <p>{project.description}</p>
      {project.results && (
        <ul className="results">{project.results.map((r) => <li key={r}>{r}</li>)}</ul>
      )}
      <div className="actions">
        <Button href="/projects" variant="outline">← All projects</Button>
        {project.liveUrl && <Button href={project.liveUrl}>Visit live</Button>}
      </div>
    </article>
  );
}
