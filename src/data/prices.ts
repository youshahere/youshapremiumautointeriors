/**
 * Services & prices page (/prices).
 * Prices come from Yousha's own service cards (Dec 2026). Seat covers follow
 * the live seat cover page: ₹10,000 to ₹20,000 per set INCLUDING GST.
 * All other prices are as on the cards: PLUS GST.
 * Images are AI concept visuals cropped from those cards, not photos of
 * Yousha's own work. Keep the "AI concept image" label visible.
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
  { title: "Premium 4/5-seater, beige", image: "/images/prices/seat-premium.jpg", alt: "Beige custom seat covers in a sedan, AI concept image" },
  { title: "7-seater SUV, full cabin", image: "/images/prices/seat-7-seater.jpg", alt: "Beige seat covers across three rows of an SUV, AI concept image" },
  { title: "Economy, custom colours", image: "/images/prices/seat-economy.jpg", alt: "Brown and cream custom seat covers, AI concept image" },
  { title: "Dual-tone, bespoke design", image: "/images/prices/seat-dual-tone.jpg", alt: "Dual-tone brown and cream seats, AI concept image" },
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
        imageAlt: "Quilted beige seats in an SUV, AI concept image",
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
        title: "Premium Car Floor Lamination",
        subtitle: "Luxury cars",
        price: "₹8,000",
        priceNote: "+ GST",
        points: ["Custom fit to your car's floor", "Premium cabin finish"],
        image: "/images/prices/floor-premium.jpg",
        imageAlt: "Black laminated floor in a luxury car cabin, AI concept image",
        waMessage: "Hi Yousha, I'd like a quote for premium floor lamination.",
      },
      {
        id: "floor-economy",
        title: "Economy Car Floor Lamination",
        subtitle: "Hatchbacks and compacts",
        price: "₹4,000 to ₹5,000",
        priceNote: "+ GST",
        points: ["Custom fit", "Easy-care protection"],
        image: "/images/prices/floor-economy.jpg",
        imageAlt: "Quilted black floor lamination in a compact car, AI concept image",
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
        title: "Genuine Leather Steering Wrap",
        subtitle: "Custom hand-stitching",
        price: "₹6,000",
        priceNote: "+ GST",
        points: ["Leather wrapping", "Tailored grip and finish"],
        image: "/images/prices/steering-leather.jpg",
        imageAlt: "Perforated leather steering wheel wrap, AI concept image",
        waMessage: "Hi Yousha, I'd like a genuine leather steering wrap.",
      },
      {
        id: "steering-rexine",
        title: "Rexine Steering Wheel Wrap",
        subtitle: "Affordable custom finish",
        price: "₹2,500",
        priceNote: "+ GST",
        points: ["Artificial leather", "Professional wrapping"],
        image: "/images/prices/steering-rexine.jpg",
        imageAlt: "Black rexine steering wheel wrap, AI concept image",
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
        imageAlt: "Refurbished beige seats, armrest and door trim, AI concept image",
        waMessage: "Hi Yousha, I'd like a quote to refurbish some interior parts.",
      },
      {
        id: "dashboard-trim",
        title: "Dashboard, Door Trim and Cushion",
        subtitle: "Custom interior finish",
        price: "Price on request",
        points: ["Dashboard, side panels and cushion work", "Send photos on WhatsApp for a quote"],
        image: "/images/prices/dashboard-trim.jpg",
        imageAlt: "Beige dashboard, door trim and seats, AI concept image",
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
        imageAlt: "Fitted dark grey car body cover with copper piping, AI concept image",
        waMessage: "Hi Yousha, I'd like a made-to-measure body cover for my car.",
      },
    ],
  },
];
