import type { Skill } from "@/types/service";
import TechLogo from "@/components/ui/TechLogo";

function Row({ skills, reverse = false }: { skills: Skill[]; reverse?: boolean }) {
  const items = [...skills, ...skills]; // doubled so the loop is seamless
  return (
    <div className={`marquee__row${reverse ? " marquee__row--reverse" : ""}`}>
      <div className="marquee__track">
        {items.map((s, i) => (
          <span
            key={i}
            className="marquee__chip"
            style={{ "--tech-color": s.color } as React.CSSProperties}
            aria-hidden={i >= skills.length}
          >
            <span className="marquee__logo"><TechLogo name={s.logo} size={16} /></span>
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}

/** One row of technology chips scrolling endlessly. */
export default function TechMarquee({ skills }: { skills: Skill[] }) {
  return (
    <div className="marquee" aria-label="Technologies">
      <Row skills={skills} />
    </div>
  );
}
