import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}
type LinkProps = BaseProps & { href: string };
type NativeProps = BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export default function Button(props: LinkProps | NativeProps) {
  const { children, variant = "primary", size = "md", className } = props;
  const classes = cn("btn", `btn--${variant}`, `btn--${size}`, className);
  if (typeof props.href === "string") {
    return <Link href={props.href} className={classes}>{children}</Link>;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...native } = props as NativeProps;
  return <button className={classes} {...native}>{children}</button>;
}
