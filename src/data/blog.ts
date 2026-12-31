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
    slug: "leather-seat-covers-vs-upholstery",
    title: "Leather Seat Covers vs Upholstery: Which Suits Your Car?",
    description:
      "Seat covers or full re-upholstery for your premium car? How each works, what it costs at Yousha in Mumbai, and how to choose based on your seats' condition.",
    keyword: "leather seat covers vs upholstery",
    date: "2026-12-29",
    image: "classic-convertible",
    intro: [
      "When car seats start to look tired, most owners in Mumbai face the same question: leather seat covers vs upholstery, which one is right? Both can make a cabin look new again, but they work in very different ways, and the better choice depends on what is happening underneath the surface.",
      "This guide explains the difference in plain terms, where each option makes sense for premium cars and family cars alike, and the simple checks that tell you which way to go before you spend any money.",
    ],
    sections: [
      {
        heading: "What a seat cover is, and what re-upholstery is",
        paragraphs: [
          "A custom seat cover is a new outer skin made to fit over your existing seat. A good one is cut to the pattern of your own car's seats, so it sits tight on the bolsters, has proper cut-outs for headrests, belts and levers, and leaves openings around side-airbag seams. The original seat stays as it is underneath.",
          "Re-upholstery means taking the old covering off the seat and replacing it with new material that is stitched and fitted directly onto the seat frame and foam. If the foam has worn out, it is rebuilt or reshaped first. The result is a seat that is new on the inside as well as the outside.",
          "A third option sits between the two: repairing only the damaged panel, such as a cracked driver's side bolster, and matching it to the rest of the seat.",
        ],
      },
      {
        heading: "When leather seat covers are the right choice",
        paragraphs: [
          "Seat covers make the most sense when the seats themselves are still in good shape and you want a fresh look, a new colour or better protection.",
        ],
        bullets: [
          "The foam is firm and the seat holds its shape when you sit in it.",
          "The original upholstery is faded, stained or dated, but not torn open.",
          "You want to protect new or good seats from daily wear, children or pets.",
          "You would like a different style, such as quilted or dual-tone, without changing the seat itself.",
          "You want the most affordable way to transform the cabin.",
        ],
      },
      {
        heading: "When the seat needs re-upholstery or repair",
        paragraphs: [
          "A cover hides the surface, but it cannot fix a problem underneath. These signs usually mean the seat itself needs work:",
        ],
        bullets: [
          "The cushion has collapsed, so you sit lower than before or can feel the frame.",
          "The leather is cracked or split through, especially on the side bolster.",
          "Seams have opened and the stitching is loose or torn.",
          "The seat has lost its shape and sags to one side.",
          "There is damp or a musty smell in the foam after the monsoon.",
        ],
      },
      {
        heading: "Premium cars: keeping the factory feel",
        paragraphs: [
          "In a Mercedes-Benz, BMW, Audi or other luxury car, the seats are part of what you paid for. Many owners want to keep the original look and feel, which is why repairing a single worn panel is often the first thing to consider when the rest of the seat is still good.",
          "When the wear has spread across several panels, full re-upholstery in a quality leatherette gives a result that looks and feels close to factory, with your choice of plain, perforated, quilted or dual-tone finishes. A well-made custom cover can also suit a premium car, as long as it is patterned on that model's seats and does not block airbag seams.",
        ],
      },
      {
        heading: "Cost, materials and warranty at Yousha",
        paragraphs: [
          "A full set of Yousha custom seat covers usually costs between ₹10,000 and ₹20,000 including GST, and ₹12,000 to ₹22,000 including GST for 7-seaters. The exact price depends on the car, the design and the material. Re-upholstery and seat repair are quoted after we see the seats, because the work depends on the foam and how much of each seat needs doing.",
          "Our covers come in 17 designs and 55 colours, in three premium leatherette grades: Napa Soft for a smooth factory-leather look, Luxe Grain with a cotton-felt backing that helps on hot Mumbai days, and Daily Tuff for the hardest daily use. Seat work carries a 3-year standard warranty, and every cover and re-upholstered seat is cut and stitched in our own workshop by a family that has been making car seats since the 1950s.",
        ],
      },
      {
        heading: "How to decide in five minutes",
        paragraphs: [
          "At our workshop in Worli, Mumbai, we inspect first and repair where repair is enough. These quick checks will point you the right way before you visit:",
        ],
        bullets: [
          "Press the seat cushion. If it springs back firmly, a cover is an option. If it stays down or feels hollow, the foam needs work first.",
          "Look at the driver's side bolster. Surface scuffs are fine under a cover; an open crack is better repaired.",
          "Check the seams along each panel for loose or broken stitching.",
          "Ask yourself what you want: a new look over sound seats (cover), or seats that feel new again (re-upholstery).",
          "Send clear photos of each seat and your car model on WhatsApp, and we will tell you honestly which option fits.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are seat covers cheaper than re-upholstery?",
        a: "Usually, yes. A full set of Yousha custom seat covers costs ₹10,000 to ₹20,000 including GST (₹12,000 to ₹22,000 for 7-seaters). Re-upholstery is quoted after inspection because it depends on the seats and the foam.",
      },
      {
        q: "Can I put a seat cover over a torn or sagging seat?",
        a: "A cover will hide the surface, but torn stitching, open cracks and collapsed foam keep getting worse underneath. It is better to repair or rebuild the seat first.",
      },
      {
        q: "Will custom seat covers block my side airbags?",
        a: "Our custom covers have cut-outs and openings around airbag seams so they do not block them. Tell us if your seats have side airbags when you book.",
      },
    ],
    related: [
      { href: "/services/car-seat-covers", label: "Custom car seat covers" },
      { href: "/services/car-upholstery", label: "Car upholstery" },
      { href: "/services/seat-repair", label: "Car seat repair in Mumbai" },
    ],
    waMessage: "Hi Yousha, should I get seat covers or re-upholstery for my car? Can I send photos?",
  },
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
