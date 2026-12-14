import { cn } from "@/lib/utils";
import TechLogo, { type TechLogoName } from "@/components/ui/TechLogo";

interface Props {
  children: React.ReactNode;
  variant?: "default" | "accent";
  icon?: TechLogoName;
}

export default function Badge({ children, variant = "default", icon }: Props) {
  return (
    <span className={cn("badge", variant === "accent" && "badge--accent", icon && "badge--icon")}>
      {icon && <TechLogo name={icon} size={13} />}
      {children}
    </span>
  );
}
