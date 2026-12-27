export const siteConfig = {
  name: "Arvex Technologies",
  tagline: "Next-generation technology",
  title: "Arvex Technologies | Website & Mobile App Developer in Tamil Nadu",
  description:
    "Arvex Technologies builds websites and mobile apps for small businesses and startups in Tamil Nadu and online across India. HRMS, CCTV AI analytics, stock management, e-commerce and custom apps.",
  url: "https://arvex-technology.vercel.app",
  email: "arulkumar471937141@gmail.com",
  phone: "+91 90254 41372",
  phoneHref: "tel:+919025441372",
  whatsappHref: "https://wa.me/919025441372?text=Hi%20Arvex%20Technologies%2C%20I%20need%20a%20website%20%2F%20app.%20Please%20share%20details.",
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
    whatsapp: "https://wa.me/919025441372?text=Hi%20Arvex%20Technologies%2C%20I%20need%20a%20website%20%2F%20app.%20Please%20share%20details.",
    instagram: "https://www.instagram.com/arvex_techsoftware_a25",
    github: "https://github.com/arultechleaf",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
  },
};
