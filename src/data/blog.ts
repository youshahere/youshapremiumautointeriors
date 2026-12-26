import type { ImageKey } from "@/data/images";
import type { FAQ } from "@/data/content";

/**
 * Blog posts for /blog. Newest first.
 *
 * New posts are drafted by the Yousha content workflow (see marketing/README.md)
 * and only go live when a pull request is reviewed and merged.
 * Rules: no invented prices, timings, warranties or job claims; facts must match
 * the service pages and marketing/brand-facts.md.
 */
export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  /** Meta description, 120 to 160 characters. */
  description: string;
  /** Main search phrase this post targets. */
  keyword: string;
  /** ISO date, e.g. 2026-12-26. */
  date: string;
  updated?: string;
  image: ImageKey;
  intro: string[];
  sections: BlogSection[];
  faqs?: FAQ[];
  /** Service pages this post points readers to. */
  related: { href: string; label: string }[];
  waMessage: string;
};

export const posts: BlogPost[] = [
  {
    slug: "luxury-car-leather-seat-care-mumbai",
    title: "Leather Seat Care for Luxury Cars in Mumbai: Cracks, Fading and When to Repair",
    description:
      "How Mumbai heat and humidity wear out leather seats in Mercedes, BMW and Audi cars, simple care steps, and the signs that a seat needs repair, not a cover.",
    keyword: "luxury car leather seat repair Mumbai",
    date: "2026-12-26",
    image: "leather-interior",
    intro: [
      "Leather is one of the first things you notice in a premium car, and one of the first things Mumbai's climate starts to wear down. Long monsoon months, strong sun through the windscreen and hours in traffic all take a toll on seats in Mercedes-Benz, BMW, Audi and other luxury cars.",
      "This guide explains what actually damages car leather here, the simple habits that slow it down, and the signs that a seat needs proper repair rather than a seat cover.",
    ],
    sections: [
      {
        heading: "What damages car leather in Mumbai",
        bullets: [
          "Heat and sun: a car parked in the open heats up fast, and UV light through the glass dries and fades the top coat of the leather, usually first on the driver's seat and the rear seat tops.",
          "Humidity: damp months keep moisture in the foam and stitching. That can leave a musty smell and, in a closed car, mould spots on seats and the roof fabric.",
          "Friction: getting in and out rubs the side bolster of the driver's seat. This is where cracks and colour loss show first in almost every car.",
          "Dirt and sweat: fine dust and body oils sit in the grain and wear the surface like sandpaper when they are not wiped off.",
        ],
      },
      {
        heading: "Simple care that makes leather last longer",
        bullets: [
          "Park in shade or use a windscreen sunshade on hot days.",
          "Wipe the seats with a soft, slightly damp microfibre cloth every week or two.",
          "Use a cleaner and conditioner made for automotive leather. Household products and strong chemicals can strip the finish.",
          "Air the car out after the monsoon and fix any water leak quickly, so the foam does not stay wet.",
          "Look after the driver's side bolster early. Small scuffs are far easier to restore than an open crack.",
        ],
      },
      {
        heading: "Signs your seat needs repair, not just a cover",
        paragraphs: [
          "A seat cover hides the surface, but it does not fix what is underneath. These signs usually mean the seat itself needs work:",
        ],
        bullets: [
          "Cracks or splits that have opened through the leather, especially on the bolster.",
          "Torn or loose stitching along the seams.",
          "A cushion that has collapsed, so you sit lower or feel the frame.",
          "Colour worn away down to the base layer in patches.",
          "Damage on one panel only, while the rest of the seat is still good.",
        ],
      },
      {
        heading: "Repair one panel or redo the whole seat?",
        paragraphs: [
          "Often only one section is damaged, such as the driver's side bolster. In that case the worn panel can be restored or replaced and matched to the rest of the seat, which keeps the factory look and costs less than re-upholstering everything.",
          "When the leather is cracked across several panels or the foam has gone, a fuller restoration or new upholstery gives a better and longer-lasting result. The right choice depends on the car, the leather and how far the wear has gone, so an inspection comes first.",
        ],
      },
      {
        heading: "How Yousha approaches luxury car seats",
        paragraphs: [
          "At our workshop in Worli, Mumbai, we inspect the seat first and repair before we replace. We have experience with interiors from brands such as Mercedes-Benz, BMW, Audi, Jaguar, Land Rover, Volvo and Lexus.",
          "The easiest way to start is to send clear photos of the damaged seat and your car model on WhatsApp. We will tell you what we see and what we would suggest.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a cracked leather car seat be repaired?",
        a: "Yes, in many cases. Surface cracks and worn colour can often be restored, and a badly damaged panel can be replaced and matched to the rest of the seat. Deep damage across several panels may need fuller re-upholstery.",
      },
      {
        q: "Is a seat cover enough for a damaged leather seat?",
        a: "A cover hides the surface but does not fix torn stitching, collapsed foam or open cracks, which can keep getting worse underneath. Repairing the seat first gives a better result.",
      },
      {
        q: "How often should I condition my car's leather seats in Mumbai?",
        a: "Wipe the seats every week or two and use an automotive leather conditioner every few months, more often if the car is parked in the sun.",
      },
    ],
    related: [
      { href: "/services/seat-repair", label: "Car seat repair in Mumbai" },
      { href: "/services/luxury-car-interiors", label: "Luxury car interiors" },
      { href: "/services/car-upholstery", label: "Car upholstery" },
    ],
    waMessage: "Hi Yousha, my car's leather seat is damaged. Can I send photos?",
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string) {
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}
