import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceController } from "@/controllers/serviceController";
import { siteConfig } from "@/config/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ServiceList from "@/components/services/ServiceList";
import CTA from "@/components/home/CTA";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return ServiceController.getAll().map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = ServiceController.getById((await params).id);
  if (!service) return { title: "Service" };
  const url = `/services/${service.id}`;
  const title = `${service.title} Services in Chennai`;
  return {
    title,
    description: service.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description: service.description, images: ["/arvex-logo.png"] },
    twitter: { title, description: service.description },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = ServiceController.getById((await params).id);
  if (!service) notFound();

  const others = ServiceController.getAll().filter((s) => s.id !== service.id).slice(0, 3);
  const url = `${siteConfig.url}/services/${service.id}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.intro,
      url,
      serviceType: service.title,
      areaServed: ["Chennai", "Tamil Nadu", "India"],
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
        { "@type": "ListItem", position: 3, name: service.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="section page-header page-header--nested svc">
        <Container>
          <nav className="svc__crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden>/</span>
            <Link href="/services">Services</Link><span aria-hidden>/</span>
            <span aria-current="page">{service.title}</span>
          </nav>

          <div className="svc__hero">
            <span className="service-card__icon svc__icon"><Icon name={service.icon} size={30} /></span>
            <h1 className="page-title">{service.title}</h1>
            <p className="lead">{service.intro}</p>
            <div className="svc__meta">
              <span className="svc__price">{service.price ?? "Custom quote"}</span>
              <div className="actions">
                <Button href="/contact" size="lg">Get a free quote</Button>
                <Button href={siteConfig.whatsappHref} variant="outline" size="lg">WhatsApp us</Button>
              </div>
            </div>
          </div>

          <div className="svc__grid">
            <div className="card svc__block">
              <h2 className="svc__h2">What you get</h2>
              <ul className="svc__checks">
                {service.deliverables.map((d) => (
                  <li key={d}><Icon name="check" size={18} className="service-card__check" /> {d}</li>
                ))}
              </ul>
            </div>
            <div className="svc__side">
              <div className="card svc__block">
                <h2 className="svc__h2">Technologies</h2>
                <ul className="tag-list">{service.tech.map((t) => <li key={t} className="badge">{t}</li>)}</ul>
              </div>
              <div className="card svc__block">
                <h2 className="svc__h2">Ideal for</h2>
                <ul className="tag-list">{service.idealFor.map((t) => <li key={t} className="badge">{t}</li>)}</ul>
              </div>
            </div>
          </div>

          <h2 className="svc__section-title">Why choose us</h2>
          <div className="svc__benefits">
            {service.benefits.map((b) => (
              <div key={b.title} className="card svc__benefit">
                <h3 className="card__title">{b.title}</h3>
                <p className="card__text">{b.text}</p>
              </div>
            ))}
          </div>

          <h2 className="svc__section-title">Frequently asked questions</h2>
          <div className="svc__faqs">
            {service.faqs.map((f) => (
              <details key={f.q} className="card svc__faq">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>

          <h2 className="svc__section-title">Other services</h2>
          <ServiceList services={others} />
        </Container>
      </section>
      <CTA />
    </>
  );
}
