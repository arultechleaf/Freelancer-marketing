import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export const metadata: Metadata = pageMetadata({
  title: "Arvex Technologies | Website for Small Business",
  description: "Need a website for your small business? Arvex Technologies builds simple, fast websites and mobile apps in Tamil Nadu. Chat on WhatsApp.",
  path: "/blog",
  absolute: true,
});

export default function BlogPage() {
  return (
    <section className="section page-header">
      <Container>
        <SectionTitle eyebrow="Arvex Technologies" title="Need a Website for Your Small Business?" align="left" as="h1" />
        <p className="lead">Your customers search on Google first. A simple website helps them find you, trust you, and call you.</p>
        <h2>How a website helps you</h2>
        <ul>
          <li>✓ Customers find you on Google</li>
          <li>✓ Your shop looks professional and trusted</li>
          <li>✓ Customers can call or WhatsApp you in one tap</li>
          <li>✓ Show your products, prices and photos</li>
          <li>✓ Get orders and enquiries while you sleep</li>
        </ul>
        <h2>What we can build for you</h2>
        <ul>
          <li>✓ Website for your shop or business</li>
          <li>✓ Mobile App</li>
          <li>✓ Online Shop (E-commerce)</li>
          <li>✓ HRMS / Staff Software</li>
          <li>✓ Stock Management Software</li>
        </ul>
        <h2>Trending Services</h2>
        <p>Most wanted services right now:</p>
        <ul>
          <li>🔥 CRM — manage client details, follow-ups and sales</li>
          <li>🔥 HRMS — staff, attendance and salary in one place</li>
          <li>🔥 CCTV AI — smart camera analytics for your shop</li>
          <li>🔥 Website — get found on Google</li>
          <li>🔥 Mobile App — your business in every pocket</li>
        </ul>
        <p>Simple price. Fast work. We reply within 24 hours. No advance needed to talk.</p>
        <p>
          <a className="map-link" href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">
            <strong>WhatsApp Us (Fast Reply)</strong>
          </a>
        </p>
        <p>
          See our work: <Link href="/projects">View Projects</Link>
        </p>
      </Container>
    </section>
  );
}
