"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import Icon from "@/components/ui/Icon";

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  return (
    <div className={cn("mobile-menu", open && "is-open")} aria-hidden={!open} inert={!open}>
      <button className="mobile-menu__backdrop" aria-label="Close menu" onClick={onClose} tabIndex={-1} />
      <aside id="mobile-navigation" className="mobile-menu__panel" role="dialog" aria-modal="true" aria-label="Mobile navigation">
        <div className="mobile-menu__header">
          <Link href="/" className="mobile-menu__brand" onClick={onClose}>
            <Image src="/logo.svg" alt="" width={32} height={32} />
            <span>{siteConfig.name}</span>
          </Link>
          <button className="mobile-menu__close" aria-label="Close menu" onClick={onClose}>✕</button>
        </div>
        <span className="mobile-menu__eyebrow">Menu</span>
        <nav className="mobile-menu__links" aria-label="Main navigation">
          {navigation.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn("mobile-menu__link", active && "is-active")}
                aria-current={active ? "page" : undefined}
                onClick={onClose}
              >
                <Icon name={item.icon} size={20} />
                <span>{item.label}</span>
                <span className="mobile-menu__arrow" aria-hidden="true">→</span>
              </Link>
            );
          })}
        </nav>
        <Link href="/contact" className="mobile-menu__cta" onClick={onClose}>
          <span>Have a project in mind?</span>
          <strong>Let&apos;s talk <span aria-hidden="true">↗</span></strong>
        </Link>
      </aside>
    </div>
  );
}
