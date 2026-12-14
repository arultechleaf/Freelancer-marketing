import { cn } from "@/lib/utils";

interface Props { eyebrow?: string; title: string; subtitle?: string; align?: "left" | "center" }

export default function SectionTitle({ eyebrow, title, subtitle, align = "center" }: Props) {
  return (
    <div className={cn("section-title", align === "center" && "section-title--center")}>
      {eyebrow && <span className="section-title__eyebrow">{eyebrow}</span>}
      <h2 className="section-title__heading">{title}</h2>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </div>
  );
}
