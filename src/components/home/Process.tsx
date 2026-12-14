import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/animations/Reveal";

const steps = [
  { title: "Discover", text: "We talk goals, audience and scope." },
  { title: "Design", text: "Wireframes and visual design for approval." },
  { title: "Develop", text: "Clean, fast code with regular updates." },
  { title: "Launch", text: "Deploy, test and hand over with support." },
];

export default function Process() {
  return (
    <section className="section">
      <Container>
        <SectionTitle eyebrow="Process" title="How we'll work together" />
        <div className="grid grid--4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <div className="card process-step">
                <span className="process-step__num">0{i + 1}</span>
                <h3 className="card__title">{s.title}</h3>
                <p className="card__text">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
