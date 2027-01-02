/**
 * Services & prices page (/prices).
 * Prices come from Yousha's own service cards (Dec 2026). Seat covers follow
 * the live seat cover page: ₹10,000 to ₹20,000 per set INCLUDING GST.
 * All other prices are as on the cards: PLUS GST.
 * Images are cropped from those cards (illustrative, not photos of specific
 * finished jobs): don't caption them as customer work.
 */

export type PriceItem = {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  /** Shown under the price, e.g. "incl. GST" or "+ GST". */
  priceNote?: string;
  points: string[];
  image: string;
  imageAlt: string;
  href?: string;
  waMessage: string;
};

export type PriceGroup = {
  id: string;
  heading: string;
  intro?: string;
  items: PriceItem[];
};

export const seatCoverStyles: { title: string; image: string; alt: string }[] = [
  { title: "Premium 4/5-seater, beige", image: "/images/prices/seat-premium.jpg", alt: "Beige custom seat covers in a sedan" },
  { title: "7-seater SUV, full cabin", image: "/images/prices/seat-7-seater.jpg", alt: "Beige seat covers across three rows of an SUV" },
  { title: "Economy, custom colours", image: "/images/prices/seat-economy.jpg", alt: "Brown and cream custom seat covers" },
  { title: "Dual-tone, bespoke design", image: "/images/prices/seat-dual-tone.jpg", alt: "Dual-tone brown and cream seats" },
];

export const priceGroups: PriceGroup[] = [
  {
    id: "seats",
    heading: "Seat covers and seat warranty",
    items: [
      {
        id: "seat-warranty",
        title: "Extended Upholstery Warranty",
        subtitle: "Up to 5 years in total",
        price: "₹3,000 per seat",
        priceNote: "+ GST",
        points: ["Extends the standard 3-year warranty on our seat work", "Terms apply: ask us for details"],
        image: "/images/prices/seat-warranty.jpg",
        imageAlt: "Quilted beige seats in an SUV",
        waMessage: "Hi Yousha, I'd like to know about the extended upholstery warranty.",
      },
    ],
  },
  {
    id: "floor",
    heading: "Floor lamination",
    items: [
      {
        id: "floor-premium",
        href: "/services/car-floor-lamination",
        title: "Premium Car Floor Lamination",
        subtitle: "Luxury cars",
        price: "₹8,000",
        priceNote: "+ GST",
        points: ["Custom fit to your car's floor", "Premium cabin finish"],
        image: "/images/prices/floor-premium.jpg",
        imageAlt: "Black laminated floor in a luxury car cabin",
        waMessage: "Hi Yousha, I'd like a quote for premium floor lamination.",
      },
      {
        id: "floor-economy",
        href: "/services/car-floor-lamination",
        title: "Economy Car Floor Lamination",
        subtitle: "Hatchbacks and compacts",
        price: "₹4,000 to ₹5,000",
        priceNote: "+ GST",
        points: ["Custom fit", "Easy-care protection"],
        image: "/images/prices/floor-economy.jpg",
        imageAlt: "Quilted black floor lamination in a compact car",
        waMessage: "Hi Yousha, I'd like a quote for floor lamination in my hatchback.",
      },
    ],
  },
  {
    id: "steering",
    heading: "Steering wheel wraps",
    items: [
      {
        id: "steering-leather",
        href: "/services/steering-wheel-wrapping",
        title: "Genuine Leather Steering Wrap",
        subtitle: "Custom hand-stitching",
        price: "₹6,000",
        priceNote: "+ GST",
        points: ["Leather wrapping", "Tailored grip and finish"],
        image: "/images/prices/steering-leather.jpg",
        imageAlt: "Perforated leather steering wheel wrap",
        waMessage: "Hi Yousha, I'd like a genuine leather steering wrap.",
      },
      {
        id: "steering-rexine",
        href: "/services/steering-wheel-wrapping",
        title: "Rexine Steering Wheel Wrap",
        subtitle: "Affordable custom finish",
        price: "₹2,500",
        priceNote: "+ GST",
        points: ["Artificial leather", "Professional wrapping"],
        image: "/images/prices/steering-rexine.jpg",
        imageAlt: "Black rexine steering wheel wrap",
        waMessage: "Hi Yousha, I'd like a rexine steering wheel wrap.",
      },
    ],
  },
  {
    id: "interior",
    heading: "Interior trim and refurbishment",
    items: [
      {
        id: "interior-parts",
        title: "Interior Part Refurbishment",
        subtitle: "Door, armrest, trim",
        price: "From ₹3,000 per part",
        priceNote: "+ GST",
        points: ["Restores worn cabin surfaces and components"],
        image: "/images/prices/interior-parts.jpg",
        imageAlt: "Refurbished beige seats, armrest and door trim",
        waMessage: "Hi Yousha, I'd like a quote to refurbish some interior parts.",
      },
      {
        id: "dashboard-trim",
        href: "/services/dashboard-leather-wrapping",
        title: "Dashboard, Door Trim and Cushion",
        subtitle: "Custom interior finish",
        price: "Price on request",
        points: ["Dashboard, side panels and cushion work", "Send photos on WhatsApp for a quote"],
        image: "/images/prices/dashboard-trim.jpg",
        imageAlt: "Beige dashboard, door trim and seats",
        waMessage: "Hi Yousha, I'd like a quote for dashboard / door trim / cushion work.",
      },
    ],
  },
  {
    id: "cover",
    heading: "Car body covers",
    items: [
      {
        id: "body-cover",
        title: "Bespoke Supercar Body Cover",
        subtitle: "For supercars and luxury cars",
        price: "From ₹10,000",
        priceNote: "+ GST",
        points: ["Made to measure for your car", "Choice of materials"],
        image: "/images/prices/body-cover.jpg",
        imageAlt: "Fitted dark grey car body cover with copper piping",
        waMessage: "Hi Yousha, I'd like a made-to-measure body cover for my car.",
      },
    ],
  },
];
