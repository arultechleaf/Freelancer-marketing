import Link from "next/link";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import MapPinIcon from "@/components/ui/MapPinIcon";
import Icon from "@/components/ui/Icon";
import ContactIcon from "@/components/ui/ContactIcons";

const socialLabels: Record<string, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  github: "GitHub",
  linkedin: "LinkedIn",
  twitter: "X (Twitter)",
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <h3 className="footer__brand navbar__name"><span className="navbar__name-initial">A</span>rvex Technologies</h3>
          <p className="footer__text">{siteConfig.tagline}</p>
          <address className="footer__address">
            <a className="map-link" href={siteConfig.mapsUrl} target="_blank" rel="noreferrer" title="Open in Google Maps">
              <MapPinIcon />
              <span>{siteConfig.address.map((line) => <span key={line}>{line}</span>)}</span>
            </a>
            <a className="map-link" href={siteConfig.phoneHref}>
              <ContactIcon name="phone" />
              <span>{siteConfig.phone}</span>
            </a>
            <a className="map-link" href={`mailto:${siteConfig.email}`}>
              <ContactIcon name="mail" />
              <span>{siteConfig.email}</span>
            </a>
          </address>
        </div>
        <nav className="footer__links" aria-label="Footer">
          {navigation.map((n) => (
            <Link key={n.href} href={n.href} className="footer__link">
              <Icon name={n.icon} size={16} />
              {n.label}
            </Link>
          ))}
          <Link href="/blog" className="footer__link">
            <Icon name="trending" size={16} />
            Website for small business
          </Link>
        </nav>
        <div className="footer__links">
          {Object.entries(siteConfig.socials).map(([k, v]) => (
            <a key={k} href={v} target="_blank" rel="noreferrer" className="footer__link">
              <ContactIcon name={k} />
              {socialLabels[k] ?? k}
            </a>
          ))}
        </div>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
    </footer>
  );
}
