"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import styles from "./AnimatedHeader.module.css";

export type HeaderIcon = "home" | "services" | "projects" | "caseStudies" | "about" | "contact";

export type HeaderTab = { id: string; label: string; icon: HeaderIcon };

export const defaultHeaderTabs: HeaderTab[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "services", label: "Services", icon: "services" },
  { id: "projects", label: "Projects", icon: "projects" },
  { id: "case-studies", label: "Case Studies", icon: "caseStudies" },
  { id: "about", label: "About", icon: "about" },
  { id: "contact", label: "Contact", icon: "contact" },
];

type Props = {
  tabs?: HeaderTab[];
  /** Controlled selected tab id. */
  value?: string;
  /** Initial tab id when uncontrolled. */
  defaultValue?: string;
  onChange?: (id: string) => void;
  ariaLabel?: string;
  className?: string;
};

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function AnimatedHeader({
  tabs = defaultHeaderTabs,
  value,
  defaultValue,
  onChange,
  ariaLabel = "Main navigation",
  className,
}: Props) {
  const [internal, setInternal] = useState(defaultValue ?? tabs[0]?.id);
  const selected = value ?? internal;
  const activeIndex = Math.max(0, tabs.findIndex((t) => t.id === selected));

  const [playing, setPlaying] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeRef = useRef(activeIndex);
  activeRef.current = activeIndex;
  const mounted = useRef(false);

  /** Moves the underline to the active tab; without animation on first paint, resize and font load. */
  const place = useCallback((animate: boolean) => {
    const ind = indicatorRef.current;
    const tab = tabRefs.current[activeRef.current];
    if (!ind || !tab) return;
    if (!animate) ind.style.transition = "none";
    ind.style.width = `${tab.offsetWidth}px`;
    ind.style.transform = `translateX(${tab.offsetLeft}px)`;
    ind.dataset.ready = "true";
    if (!animate) {
      void ind.offsetWidth; // flush styles so the restored transition doesn't animate this jump
      ind.style.transition = "";
    }
  }, []);

  /** Scrolls the nav (mobile) so the active tab is fully visible. */
  const reveal = useCallback((smooth: boolean) => {
    const list = listRef.current;
    const tab = tabRefs.current[activeRef.current];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const pad = 16;
    const left = tab.offsetLeft;
    const right = left + tab.offsetWidth;
    let target: number | null = null;
    if (left - pad < list.scrollLeft) target = left - pad;
    else if (right + pad > list.scrollLeft + list.clientWidth) target = right + pad - list.clientWidth;
    if (target !== null) list.scrollTo({ left: target, behavior: smooth && !reducedMotion() ? "smooth" : "auto" });
  }, []);

  useLayoutEffect(() => {
    const first = !mounted.current;
    mounted.current = true;
    place(!first);
    reveal(!first);
  }, [activeIndex, place, reveal]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(() => place(false));
    ro.observe(list);
    tabRefs.current.forEach((t) => t && ro.observe(t));
    let alive = true;
    document.fonts?.ready.then(() => alive && place(false));
    return () => {
      alive = false;
      ro.disconnect();
    };
  }, [tabs, place]);

  /** Replays a tab's icon animation (restarts it if it is already running). */
  const playTimer = useRef<number | undefined>(undefined);
  const play = (id: string) => {
    window.clearTimeout(playTimer.current);
    setPlaying(null);
    requestAnimationFrame(() => {
      setPlaying(id);
      playTimer.current = window.setTimeout(() => setPlaying(null), 1000);
    });
  };
  useEffect(() => () => window.clearTimeout(playTimer.current), []);

  const select = (index: number, focus = false) => {
    const tab = tabs[index];
    if (!tab) return;
    if (focus) tabRefs.current[index]?.focus();
    play(tab.id);
    if (tab.id === selected) return;
    if (value === undefined) setInternal(tab.id);
    onChange?.(tab.id);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = tabs.length - 1;
    const next =
      e.key === "ArrowRight" ? (activeIndex === last ? 0 : activeIndex + 1)
      : e.key === "ArrowLeft" ? (activeIndex === 0 ? last : activeIndex - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <header className={[styles.header, className].filter(Boolean).join(" ")}>
      <div ref={listRef} className={styles.list} role="tablist" aria-label={ariaLabel} onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => {
          const active = i === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`ah-tab-${tab.id}`}
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              className={styles.tab}
              data-icon={tab.icon}
              data-play={playing === tab.id || undefined}
              style={{ ["--i" as string]: i }}
              onClick={() => select(i)}
            >
              <TabIcon name={tab.icon} />
              <span className={styles.label}>{tab.label}</span>
            </button>
          );
        })}
        <span ref={indicatorRef} className={styles.indicator} aria-hidden="true" />
      </div>
    </header>
  );
}

function TabIcon({ name }: { name: HeaderIcon }) {
  return (
    <svg
      className={styles.icon}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

const ICONS: Record<HeaderIcon, React.ReactNode> = {
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </>
  ),
  services: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  projects: (
    <>
      <polyline className={styles.draw} pathLength={1} points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline className={styles.draw} pathLength={1} points="16 7 22 7 22 13" />
    </>
  ),
  caseStudies: (
    <>
      <path d="M3 21h18" />
      <path className={styles.bar} d="M6 18v-5" />
      <path className={styles.bar} d="M12 18V6" />
      <path className={styles.bar} d="M18 18v-8" />
    </>
  ),
  about: (
    <>
      <g className={styles.head}>
        <circle cx="12" cy="8" r="4" />
      </g>
      <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
    </>
  ),
  contact: (
    <>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path className={styles.flap} d="m3 6 9 7 9-7" />
    </>
  ),
};
