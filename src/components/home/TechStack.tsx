import type { Skill } from "@/types/service";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import MobileSlider from "@/components/ui/MobileSlider";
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
        <MobileSlider label="Technologies" className="mslider--cols-2 mslider--tablet">
          {groups.map((g) => {
            const items = skills.filter((s) => s.category === g.key);
            return (
              <div key={g.key} className="tech-group">
                <h3 className="tech-group__title">{g.label}</h3>
                <div className="tech-grid">
                  {items.map((s) => (
                    <div key={s.name} className="tech-item" style={{ "--tech-color": s.color } as React.CSSProperties}>
                      <span className="tech-item__icon"><TechLogo name={s.logo} /></span>
                      <span className="tech-item__name">{s.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </MobileSlider>
      </Container>
    </section>
  );
}
