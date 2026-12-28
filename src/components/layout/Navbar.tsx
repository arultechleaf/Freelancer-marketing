"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navigation } from "@/data/navigation";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Icon from "@/components/ui/Icon";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const pathname = usePathname();
  const progress = useScrollProgress();
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link href="/" className="navbar__brand" aria-label="Arvex Technologies home">
          <Image className="navbar__logo" src="/logo.svg" alt="" width={30} height={30} priority />
          <span className="navbar__name"><span className="navbar__name-initial">A</span>rvex Technologies</span>
        </Link>
        <nav className="navbar__links">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={cn("navbar__link", pathname === item.href && "is-active")}>
              <Icon name={item.icon} size={18} />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="navbar__actions">
          <ThemeToggle />
          <div className="navbar__cta"><Button href="/contact" size="sm">Contact Us</Button></div>
          <button className="navbar__toggle" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(true)}>☰</button>
        </div>
      </div>
      <div className="navbar__progress" style={{ width: `${progress}%` }} />
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
