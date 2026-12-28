import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ServiceController } from "@/controllers/serviceController";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ServiceList from "@/components/services/ServiceList";
import CTA from "@/components/home/CTA";

export const metadata: Metadata = pageMetadata({
  title: "Arvex Technologies | Website & Mobile App Development Services",
  description: "Website development, mobile apps, e-commerce, HRMS and custom software services by Arvex Technologies in Tamil Nadu.",
  path: "/services",
  absolute: true,
});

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
