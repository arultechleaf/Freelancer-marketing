import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";
import Navbar from "@/components/layout/Navbar";
import BackButton from "@/components/layout/BackButton";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/animations/PageTransition";
import { themeInitScript } from "@/lib/theme";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: [
    "website developer Tamil Nadu",
    "mobile app developer Tamil Nadu",
    "website development for small business",
    "freelance web developer India",
    "HRMS software",
    "CCTV camera analytics AI",
    "stock management software",
    "e-commerce website development",
    "Arvex Technologies",
  ],
  authors: [{ name: "Arul, Arvex Technologies" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: "Arvex Technologies",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Arvex Technologies",
              description: siteConfig.description,
              url: siteConfig.url,
              email: siteConfig.email,
              telephone: siteConfig.phone,
              address: {
                "@type": "PostalAddress",
                addressRegion: "Tamil Nadu",
                addressCountry: "IN",
              },
              areaServed: ["Tamil Nadu", "India", "Online"],
              sameAs: [siteConfig.socials.instagram, siteConfig.socials.github],
            }),
          }}
        />
      </head>
      <body>
        <Navbar />
        <BackButton />
        <main><PageTransition>{children}</PageTransition></main>
        <Footer />
      </body>
    </html>
  );
}
