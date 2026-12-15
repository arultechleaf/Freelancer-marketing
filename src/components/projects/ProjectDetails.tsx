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
      {project.flow && (
        <section className="flow" aria-labelledby="flow-heading">
          <h2 id="flow-heading" className="flow__heading">How it works</h2>
          <ol className="fc">
            <li className="fc__terminal">Start</li>
            {project.flow.map((step, i) => (
              <li key={step.title} className="fc__item">
                <span className="fc__arrow" aria-hidden="true" />
                <div className="fc__node">
                  <span className="fc__num" aria-hidden="true">{i + 1}</span>
                  <strong className="fc__title">{step.title}</strong>
                  <p className="fc__text">{step.text}</p>
                </div>
                {step.decision && (
                  <>
                    <span className="fc__arrow" aria-hidden="true" />
                    <div className="fc__decision">
                      <div className="fc__diamond"><span>{step.decision.question}</span></div>
                      <div className="fc__branch">
                        <span className="fc__branch-line" aria-hidden="true"><em>No</em></span>
                        <div className="fc__node fc__node--alt">{step.decision.no}</div>
                      </div>
                    </div>
                    <span className="fc__yes">Yes</span>
                  </>
                )}
              </li>
            ))}
            <li className="fc__item">
              <span className="fc__arrow" aria-hidden="true" />
              <span className="fc__terminal">End</span>
            </li>
          </ol>
        </section>
      )}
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
