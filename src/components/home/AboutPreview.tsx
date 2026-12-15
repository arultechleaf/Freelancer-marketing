import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import CountUp from "@/components/animations/CountUp";

const stats = [
  { to: 10, suffix: "+", label: "Projects" },
  { to: 3, suffix: " yrs", label: "Experience" },
  { to: 30, suffix: "+", label: "Happy clients" },
];

export default function AboutPreview() {
  return (
    <section className="section">
      <Container className="split">
        <div>
          <SectionTitle eyebrow="About Arvex" title="Your next technology partner" align="left" />
          <p className="lead">We help startups and small businesses launch websites that look great and perform even better.</p>
          <Button href="/about" variant="ghost">More about Arvex →</Button>
        </div>
        <div className="stats">
          {stats.map((s) => <div key={s.label} className="stats__item"><strong><CountUp to={s.to} suffix={s.suffix} /></strong><span>{s.label}</span></div>)}
        </div>
      </Container>
    </section>
  );
}
