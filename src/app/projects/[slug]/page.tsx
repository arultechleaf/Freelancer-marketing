import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectController } from "@/controllers/projectController";
import Container from "@/components/ui/Container";
import ProjectDetails from "@/components/projects/ProjectDetails";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ProjectController.getSlugs();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = ProjectController.getBySlug((await params).slug);
  const { slug } = await params;
  if (!project) return { title: "Project" };
  const url = `/projects/${slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: project.title, description: project.summary, images: [project.image ?? "/arvex-logo.png"] },
    twitter: { title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = ProjectController.getBySlug((await params).slug);
  if (!project) notFound();
  return (
    <section className="section page-header page-header--nested">
      <Container><ProjectDetails project={project} /></Container>
    </section>
  );
}
