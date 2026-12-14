import type { Service } from "@/types/service";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ServiceList from "@/components/services/ServiceList";
import Button from "@/components/ui/Button";

export default function ServicesPreview({ services }: { services: Service[] }) {
  return (
    <section className="section section--alt">
      <Container>
        <SectionTitle eyebrow="Services" title="What I can do for you" />
        <ServiceList services={services} />
        <div className="center"><Button href="/services" variant="outline">All services</Button></div>
      </Container>
    </section>
  );
}
