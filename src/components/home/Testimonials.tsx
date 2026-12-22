import type { Testimonial } from "@/types/service";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import MobileSlider from "@/components/ui/MobileSlider";

export default function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section className="section section--alt">
      <Container>
        <SectionTitle eyebrow="Testimonials" title="What clients say" />
        <MobileSlider label="Testimonials" className="mslider--cols-3">
          {items.map((t) => (
            <figure key={t.name} className="card testimonial">
              <blockquote>“{t.quote}”</blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
            </figure>
          ))}
        </MobileSlider>
      </Container>
    </section>
  );
}
