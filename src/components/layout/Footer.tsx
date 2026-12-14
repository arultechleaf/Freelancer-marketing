import Link from "next/link";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <h3 className="footer__brand">{siteConfig.name}</h3>
          <p className="footer__text">{siteConfig.description}</p>
        </div>
        <nav className="footer__links">
          {navigation.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
        <div className="footer__links">
          {Object.entries(siteConfig.socials).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noreferrer">{k}</a>)}
        </div>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
    </footer>
  );
}
