import { cn } from "@/lib/utils";

interface Props { eyebrow?: string; title: string; subtitle?: string; align?: "left" | "center"; as?: "h1" | "h2" }

export default function SectionTitle({ eyebrow, title, subtitle, align = "center", as: Heading = "h2" }: Props) {
  return (
    <div className={cn("section-title", align === "center" && "section-title--center")}>
      {eyebrow && <span className="section-title__eyebrow">{eyebrow}</span>}
      <Heading className="section-title__heading">{title}</Heading>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </div>
  );
}
