import type { Metadata } from "next";
import { ServiceController } from "@/controllers/serviceController";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import TechStack from "@/components/home/TechStack";
import Process from "@/components/home/Process";
import CTA from "@/components/home/CTA";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="section page-header">
        <Container className="narrow">
          <SectionTitle eyebrow="About me" title="Designer. Developer. Problem solver." />
          <p className="lead">I&apos;m a freelance web developer with 3+ years of experience helping brands launch fast, beautiful websites.</p>
          <p>I care about performance, accessibility and clear communication. Every project gets my full attention from first call to launch day and beyond.</p>
        </Container>
      </section>
      <TechStack skills={ServiceController.getSkills()} />
      <Process />
      <CTA />
    </>
  );
}
