export const siteConfig = {
  name: "Arvex Technology",
  tagline: "Next-generation technology",
  title: "Arvex Technologies | Website & Mobile App Developer in Tamil Nadu",
  description:
    "Arvex Technologies builds websites and mobile apps for small businesses and startups in Tamil Nadu and online across India. HRMS, CCTV AI analytics, stock management, e-commerce and custom apps.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://arvex-technology.vercel.app",
  email: "arulkumar471937141@gmail.com",
  phone: "+91 90254 41372",
  phoneHref: "tel:+919025441372",
  whatsappHref: "https://wa.me/919025441372",
  address: [
    "453, Krinar kovail Street",
    "Mottur Village, Kumarajuprt Post",
    "Pallipet Taluk, Thiruvalur District, Chennai, 631203",
    "Tamil Nadu, India",
  ],
  /** Google Maps search for the address above; opens in Maps when clicked. */
  get mapsUrl() {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${this.name}, ${this.address.join(", ")}`)}`;
  },
  socials: {
    whatsapp: "https://wa.me/919025441372",
    instagram: "https://www.instagram.com/arvex_techsoftware_a25",
    github: "https://github.com/arultechleaf",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
  },
};
