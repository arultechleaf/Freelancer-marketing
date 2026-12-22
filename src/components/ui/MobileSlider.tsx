"use client";
import { Children, useRef, useState, type ReactNode } from "react";

/**
 * Grid on tablet/desktop; on phones (<=640px) a swipeable carousel with
 * scroll-snap, dots and a "1 / N" counter. Layout switches purely in CSS.
 */
export default function MobileSlider({ children, label, className }: { children: ReactNode; label: string; className?: string }) {
  const items = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function onScroll() {
    const el = trackRef.current;
    if (!el) return;
    const slide = el.firstElementChild as HTMLElement | null;
    if (!slide) return;
    const step = slide.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    setActive(Math.min(items.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
  }

  function goTo(i: number) {
    const el = trackRef.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (el && slide) el.scrollTo({ left: slide.offsetLeft - el.offsetLeft, behavior: "smooth" });
  }

  return (
    <div className={className ? `mslider ${className}` : "mslider"}>
      <div ref={trackRef} className="mslider__track" onScroll={onScroll} role="region" aria-label={label}>
        {items.map((child, i) => (
          <div key={i} className="mslider__slide" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
            {child}
          </div>
        ))}
      </div>
      <div className="mslider__nav">
        <div className="mslider__dots">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === active ? "mslider__dot is-active" : "mslider__dot"}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <span className="mslider__count">{active + 1} / {items.length}</span>
      </div>
    </div>
  );
}
