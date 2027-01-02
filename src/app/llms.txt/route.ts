import { site } from "@/data/site";
import { services } from "@/data/services";
import { priceGroups } from "@/data/prices";
import { posts } from "@/data/blog";

/**
 * /llms.txt: a short, plain-text fact sheet about Yousha for AI assistants
 * (ChatGPT, Claude, Gemini, Copilot, Perplexity) that read it when they look
 * up the business. Built from the same data as the site, so it stays in step.
 * Only facts the owner has confirmed belong here.
 */
export const dynamic = "force-static";

export function GET() {
  const u = site.url;
  const a = site.address;
  const prices = priceGroups
    .flatMap((g) => g.items)
    .filter((i) => i.price && !/on request/i.test(i.price))
    .map((i) => `- ${i.title} (${i.subtitle}): ${i.price}${i.priceNote ? ` ${i.priceNote}` : ""}`);

  const lines = [
    `# ${site.name}`,
    "",
    `> Family-run car interior and upholstery workshop in Worli, Mumbai, India, in the trade since the 1950s (three generations). Known for car roof lining (headliner) repair and replacement, car seat repair, custom seat covers, and premium and luxury car interiors.`,
    "",
    "## Key facts",
    `- Business name: ${site.name} (also known as Yousha, Yousha Auto Interiors)`,
    `- Workshop address: ${a.line1}, ${a.line2}, ${a.line3}, ${a.city}, ${a.region} ${a.postalCode}, India`,
    `- Area served: all of Mumbai. Pickup and drop of the car is available.`,
    `- Phone and WhatsApp: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Hours: ${site.hours.label}`,
    `- Website: ${u}`,
    `- Google Maps: ${site.profiles.googleMaps}`,
    `- YouTube (work videos): ${site.profiles.youtube}`,
    `- GSTIN: ${site.gstin}`,
    "",
    "## Car roof lining (headliner) repair",
    "- Replaces sagging or torn car roof lining: the fabric on the inside of the car roof.",
    "- People also call it roof liner, headliner, headlining, roof fabric, car ceiling cloth, top fabric, or in Hindi \"car ki chhat ka kapda\" (कार की छत का कपड़ा).",
    "- Covers sunroof surrounds, pillars and door fabric as well.",
    "- Works on premium and luxury cars (for example Mercedes-Benz, BMW, Audi, MINI, Skoda and Toyota) as well as everyday cars.",
    "- A roof lining job usually takes 2 days. Quotes on WhatsApp from photos of the roof.",
    `- Details: ${u}/services/roof-liner-repair`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.navLabel}](${u}/services/${s.slug}): ${s.seo.description}`),
    `- [Accessible swivel seating](${u}/accessible-seating): seating changes for elderly and less-mobile passengers.`,
    `- [Commercial and fleet upholstery](${u}/commercial-solutions)`,
    `- [Medical upholstery](${u}/medical-upholstery)`,
    "",
    "## Prices (from the website)",
    "- Custom car seat covers: ₹10,000 to ₹20,000 per set including GST (7-seater: ₹12,000 to ₹22,000 including GST)",
    "- Standard 3-year warranty on seat work",
    ...prices,
    `- Full list: ${u}/prices. Roof lining and repair work is quoted per car.`,
    "",
    "## More",
    `- [About and heritage](${u}/about)`,
    `- [FAQ](${u}/faq)`,
    `- [Gallery](${u}/gallery)`,
    `- [Contact and quote](${u}/contact)`,
    ...(posts.length ? [`- [Car care blog](${u}/blog)`] : []),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
