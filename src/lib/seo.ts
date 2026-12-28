import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const shareImage = { url: "/og-image.png", width: 1200, height: 630, alt: siteConfig.name };

interface PageMeta {
  /** Shown in Google as "{title} | Arvex Technologies" unless `absolute` is set. */
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as written, without adding the company name. */
  absolute?: boolean;
  type?: "website" | "article";
}

/**
 * Metadata for one page. Next.js replaces openGraph/twitter as a whole instead of
 * merging them with the layout, so every page must set the full share preview.
 */
export function pageMetadata({ title, description, path, absolute = false, type = "website" }: PageMeta): Metadata {
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, locale: "en_IN", siteName: siteConfig.name, url: path, title, description, images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}
