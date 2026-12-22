import type { Metadata } from "next";
import Link from "next/link";
import { ProjectController } from "@/controllers/projectController";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Badge from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Case studies showing how Arvex Technology delivers web, mobile and blockchain solutions with measurable results.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <section className="section page-header">
      <Container>
        <SectionTitle eyebrow="Case studies" title="Real results for real clients" as="h1" />
        <div className="stack">
          {ProjectController.getCaseStudies().map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="card case-study">
              <div>
                <Badge variant="accent">{p.category}</Badge>
                <h3 className="card__title">{p.title}</h3>
                <p className="card__text">{p.description}</p>
              </div>
              <ul className="results">{p.results?.map((r) => <li key={r}>{r}</li>)}</ul>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
