import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ContactForm from "@/components/contact/ContactForm";
import MapPinIcon from "@/components/ui/MapPinIcon";
import ContactIcon from "@/components/ui/ContactIcons";

export const metadata: Metadata = pageMetadata({
  title: "Arvex Technologies | Get a Website or App in Tamil Nadu",
  description: "Contact Arvex Technologies for website and mobile app development in Tamil Nadu. Call or WhatsApp +91 90254 41372.",
  path: "/contact",
  absolute: true,
});

export default function ContactPage() {
  return (
    <section className="section page-header">
      <Container className="split contact-split">
        <div>
          <SectionTitle eyebrow="Arvex Technologies" title="Need a Website or App?" align="left" as="h1" />
          <p className="lead">Simple. Tell us what you need. We reply within 24 hours. No advance needed to talk.</p>
          <p>✓ Website  ✓ Mobile App  ✓ Online Shop  ✓ HRMS / Software</p>
          <address className="contact-address">
            <a className="map-link" href={siteConfig.phoneHref}>
              <ContactIcon name="phone" size={22} />
              <span>
                <strong>Call Us</strong>
                <span>{siteConfig.phone}</span>
              </span>
            </a>
            <a className="map-link" href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">
              <ContactIcon name="whatsapp" size={22} />
              <span>
                <strong>WhatsApp Us (Fast Reply)</strong>
                <span>Tap here to chat now</span>
              </span>
            </a>
            <a className="map-link" href={`mailto:${siteConfig.email}`}>
              <ContactIcon name="mail" size={22} />
              <span>
                <strong>Email Us</strong>
                <span>{siteConfig.email}</span>
              </span>
            </a>
            <a className="map-link" href={siteConfig.mapsUrl} target="_blank" rel="noreferrer" title="Open in Google Maps">
              <MapPinIcon size={22} />
              <span>
                <strong>{siteConfig.name}</strong>
                {siteConfig.address.map((line) => <span key={line}>{line}</span>)}
                <em className="map-link__hint">View on Google Maps ↗</em>
              </span>
            </a>
          </address>
        </div>
        <div className="card contact-card"><ContactForm /></div>
      </Container>
    </section>
  );
}
