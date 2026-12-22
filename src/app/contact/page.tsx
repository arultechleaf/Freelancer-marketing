import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ContactForm from "@/components/contact/ContactForm";
import MapPinIcon from "@/components/ui/MapPinIcon";
import ContactIcon from "@/components/ui/ContactIcons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Arvex Technology in Chennai, Tamil Nadu for web, mobile and blockchain development. Call, WhatsApp or email us.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="section page-header">
      <Container className="split contact-split">
        <div>
          <SectionTitle eyebrow="Contact" title="Let's work together" align="left" as="h1" />
          <p className="lead">Tell us about your project and we&apos;ll get back to you within 24 hours.</p>
          <address className="contact-address">
            <a className="map-link" href={siteConfig.phoneHref}>
              <ContactIcon name="phone" size={22} />
              <span>
                <strong>Phone</strong>
                <span>{siteConfig.phone}</span>
              </span>
            </a>
            <a className="map-link" href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">
              <ContactIcon name="whatsapp" size={22} />
              <span>
                <strong>WhatsApp</strong>
                <span>Chat with us on {siteConfig.phone}</span>
              </span>
            </a>
            <a className="map-link" href={`mailto:${siteConfig.email}`}>
              <ContactIcon name="mail" size={22} />
              <span>
                <strong>Email</strong>
                <span>{siteConfig.email}</span>
              </span>
            </a>
            <a className="map-link" href={siteConfig.mapsUrl} target="_blank" rel="noreferrer" title="Open in Google Maps">
              <MapPinIcon size={22} />
              <span>
                <strong>{siteConfig.name}</strong>
                {siteConfig.address.map((line) => <span key={line}>{line}</span>)}
                <em className="map-link__hint">View on Google Maps â†—</em>
              </span>
            </a>
          </address>
        </div>
        <div className="card contact-card"><ContactForm /></div>
      </Container>
    </section>
  );
}
