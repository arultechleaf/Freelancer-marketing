import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import TechLogo, { type TechLogoName } from "@/components/ui/TechLogo";
import RotatingWords from "@/components/animations/RotatingWords";
import { siteConfig } from "@/config/site";

const orbit: { logo: TechLogoName; color: string; name: string }[] = [
  { logo: "react", color: "#149eca", name: "React" },
  { logo: "angular", color: "#dd0031", name: "Angular" },
  { logo: "nodejs", color: "#5fa04e", name: "Node.js" },
  { logo: "nestjs", color: "#e0234e", name: "NestJS" },
  { logo: "mysql", color: "#4479a1", name: "MySQL" },
  { logo: "chain", color: "#6c5ce7", name: "Blockchain" },
];

export default function Hero() {
  return (
    <section className="hero">
      {/* animated background */}
      <div className="hero__bg" aria-hidden>
        <span className="hero__blob hero__blob--1" />
        <span className="hero__blob hero__blob--2" />
        <span className="hero__blob hero__blob--3" />
        <span className="hero__grid" />
      </div>

      <Container className="hero__inner">
        <div className="hero__content">
          <span className="hero__eyebrow hero-in" style={{ animationDelay: "0ms" }}>
            <span className="hero__dot" /> {siteConfig.tagline}
          </span>
          <h1 className="hero__title hero-in" style={{ animationDelay: "120ms" }}>
            <span className="hero__title-line">We build web &amp; mobile apps that</span>
            <RotatingWords words={["grow your business", "convert visitors", "scale on Web3", "delight users"]} />
          </h1>
          <p className="hero__subtitle hero-in" style={{ animationDelay: "240ms" }}>
            Arvex creates fast, modern web apps, mobile apps, and blockchain solutions.
          </p>
          <div className="actions hero-in" style={{ animationDelay: "360ms" }}>
            <Button href="/contact" size="lg" className="btn--shine">Start a project</Button>
            <Button href="/projects" variant="outline" size="lg">View work</Button>
          </div>
        </div>

        {/* orbiting tech logos */}
        <div className="hero__visual hero-in" style={{ animationDelay: "300ms" }} aria-hidden>
          <div className="orbit">
            <div className="orbit__ring orbit__ring--outer" />
            <div className="orbit__ring orbit__ring--inner" />
            <div className="orbit__center">
              <span className="orbit__code">&lt;/&gt;</span>
              <span className="orbit__label">Full-Stack</span>
            </div>
            <div className="orbit__track">
              {orbit.map((o, i) => (
                <span
                  key={o.logo}
                  className="orbit__item"
                  style={{ "--i": i, "--n": orbit.length, "--c": o.color } as React.CSSProperties}
                >
                  <span className="orbit__upright">
                    <span className="orbit__icon"><TechLogo name={o.logo} size={22} /></span>
                    <span className="orbit__name">{o.name}</span>
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
