import type { Metadata } from "next";
import { ServiceController } from "@/controllers/serviceController";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ServiceList from "@/components/services/ServiceList";
import CTA from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "Services",
  description: "Web development, mobile apps, e-commerce, blockchain & Web3, HRMS and business software, CCTV analytics, UI/UX design and SEO services in Chennai by Arvex Technology.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="section page-header">
        <Container>
          <SectionTitle eyebrow="Services" title="Everything you need to win online" as="h1" subtitle="Pick a service or combine them into a full package." />
          <ServiceList services={ServiceController.getAll()} detailed />
        </Container>
      </section>
      <CTA />
    </>
  );
}
