import type { Skill } from "@/types/service";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/animations/Reveal";
import TechLogo from "@/components/ui/TechLogo";

const groups: { key: Skill["category"]; label: string }[] = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend & Security" },
  { key: "mobile", label: "Mobile" },
  { key: "database", label: "Databases" },
];

export default function TechStack({ skills }: { skills: Skill[] }) {
  return (
    <section className="section section--alt">
      <Container>
        <SectionTitle
          align="left"
          eyebrow="Tech stack"
          title="Technologies I work with"
          subtitle={`${skills.length} technologies across frontend, mobile, backend and databases.`}
        />
        <div className="tech-groups">
          {groups.map((g) => {
            const items = skills.filter((s) => s.category === g.key);
            if (!items.length) return null;
            return (
              <div key={g.key} className="tech-group">
                <h3 className="tech-group__title">{g.label}</h3>
                <div className="tech-grid">
                  {items.map((s, i) => (
                    <Reveal key={s.name} delay={i * 80}>
                      <div className="tech-item" style={{ "--tech-color": s.color } as React.CSSProperties}>
                        <span className="tech-item__icon"><TechLogo name={s.logo} /></span>
                        <span className="tech-item__name">{s.name}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
