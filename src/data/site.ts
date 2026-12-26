export const site = {
  name: "Yousha Premium Auto Interiors",
  shortName: "Yousha",
  tagline: "Three Generations of Craftsmanship. Reimagined for Modern Mobility.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yousha.in",
  phone: "+91 86552 98341",
  phoneHref: "tel:+918655298341",
  whatsappNumber: "918655298341",
  /** Extra call numbers, shown after the main number (footer, contact, prices). */
  altPhones: [
    { label: "+91 98217 88778", href: "tel:+919821788778" },
  ],
  email: "info@yousha.in",
  /** Opening hours, kept the same as the Google Business Profile. */
  hours: { label: "Open daily, 10 AM to 10 PM", opens: "10:00", closes: "22:00" },
  /** Official profiles, used in the business schema (sameAs) and footer links. */
  profiles: {
    googleMaps: "https://www.google.com/maps?cid=4224924182672753218",
    youtube: "https://www.youtube.com/channel/UCMDcsjUpT-YTRQz8CA8MncQ",
  },
  address: {
    line1: "Ground Floor, G/9, Plot CS-109/2, Parel Sahyadri CHS",
    line2: "Dainik Shivneri Marg, near Phoenix Palladium",
    line3: "Worli Naka, Acharya Atre Chowk",
    city: "Mumbai",
    region: "Maharashtra",
    postalCode: "400018",
    country: "IN",
  },
  addressOneLine:
    "Ground Floor, G/9, Plot CS-109/2, Parel Sahyadri CHS, Dainik Shivneri Marg, near Phoenix Palladium, Worli Naka, Mumbai, Maharashtra – 400018",
  mapQuery:
    "Parel Sahyadri CHS, Dainik Shivneri Marg, near Phoenix Palladium, Worli Naka, Mumbai 400018",
  footerLine: "Premium Auto Interiors • Custom Upholstery • Accessible Mobility • Restoration",
  footerHeritage: "Since the 1950s | Three Generations of Craftsmanship",
  gstin: "27ACOPF9204D1ZQ",
  legalConstitution: "Proprietorship",
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const nav = {
  main: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services", children: true },
    { label: "Accessible Seating", href: "/accessible-seating" },
    { label: "Luxury & Restoration", href: "/services/luxury-car-interiors" },
    { label: "Commercial", href: "/commercial-solutions" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  footerCompany: [
    { label: "Home", href: "/" },
    { label: "About & Heritage", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Services & Prices", href: "/prices" },
    { label: "FAQ", href: "/faq" },
    { label: "Car Care Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  footerSpecialist: [
    { label: "Accessible Seating", href: "/accessible-seating" },
    { label: "Commercial & Fleet", href: "/commercial-solutions" },
    { label: "Medical Upholstery", href: "/medical-upholstery" },
  ],
} as const;
