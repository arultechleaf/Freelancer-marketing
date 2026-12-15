import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="section page-header">
      <Container className="split">
        <div>
          <SectionTitle eyebrow="Contact" title="Let's work together" align="left" />
          <p className="lead">Tell us about your project and we&apos;ll get back to you within 24 hours.</p>
          <p>Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
        </div>
        <div className="card"><ContactForm /></div>
      </Container>
    </section>
  );
}
