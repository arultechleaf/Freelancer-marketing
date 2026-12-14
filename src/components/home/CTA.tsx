import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function CTA({ title = "Have a project in mind?", text = "Let's build something great together." }: { title?: string; text?: string }) {
  return (
    <section className="section">
      <Container>
        <div className="cta">
          <h2>{title}</h2>
          <p>{text}</p>
          <Button href="/contact" size="lg" className="btn--light">Get in touch</Button>
        </div>
      </Container>
    </section>
  );
}
