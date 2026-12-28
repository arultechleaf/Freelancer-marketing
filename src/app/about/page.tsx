import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ServiceController } from "@/controllers/serviceController";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import TechStack from "@/components/home/TechStack";
import Process from "@/components/home/Process";
import CTA from "@/components/home/CTA";
import Reveal from "@/components/animations/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "Arvex Technologies is a web, mobile app and software development team in Tamil Nadu. See our story, our values and how we work with growing businesses.",
  path: "/about",
});

const values = [
  {
    title: "Built for real goals",
    text: "We start with your business needs and shape every design and technical decision around measurable outcomes.",
  },
  {
    title: "Clear collaboration",
    text: "You get straightforward updates, honest recommendations, and a predictable process from discovery to launch.",
  },
  {
    title: "Quality that lasts",
    text: "We build accessible, responsive, and maintainable solutions that remain easy to improve as your business grows.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section page-header">
        <Container className="narrow">
          <SectionTitle eyebrow="About Arvex" title="Technology. Design. Problem solving." as="h1" />
          <p className="lead">Arvex Technologies brings 3+ years of experience helping brands launch fast, beautiful websites.</p>
          <p>We care about performance, accessibility, and clear communication. Every project gets our full attention from first call to launch day and beyond.</p>
        </Container>
      </section>
      <section className="section section--alt">
        <Container className="split">
          <div>
            <SectionTitle
              eyebrow="Our story"
              title="A focused technology partner for growing businesses"
              align="left"
            />
            <p className="lead">
              Arvex Technologies helps startups and businesses turn ideas into practical digital products.
            </p>
            <p>
              From a first website to a complex business platform, we combine thoughtful design with dependable
              engineering. Our approach keeps projects focused, understandable, and ready to scale.
            </p>
          </div>
          <div className="stats">
            <div className="stats__item"><strong>3+</strong><span>Years of experience</span></div>
            <div className="stats__item"><strong>10+</strong><span>Projects delivered</span></div>
            <div className="stats__item"><strong>100%</strong><span>Client-focused work</span></div>
          </div>
        </Container>
      </section>
      <section className="section">
        <Container>
          <SectionTitle
            eyebrow="What guides us"
            title="The values behind every project"
            subtitle="Good technology starts with understanding people, priorities, and long-term value."
          />
          <div className="grid grid--3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 100}>
                <article className="card">
                  <span className="process-step__num">0{index + 1}</span>
                  <h3 className="card__title">{value.title}</h3>
                  <p className="card__text">{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <TechStack skills={ServiceController.getSkills()} />
      <Process />
      <CTA />
    </>
  );
}
