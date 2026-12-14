"use client";
import { useEffect, useRef, useState } from "react";
import { revealDefaults, type RevealDirection } from "@/lib/animations";
import { cn } from "@/lib/utils";

export default function Reveal({ children, direction = "up", delay = 0 }: { children: React.ReactNode; direction?: RevealDirection; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); io.disconnect(); }
    }, revealDefaults);
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal", `reveal--${direction}`, visible && "is-visible")} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
