import { site } from "@/data/site";
import type { FAQ } from "@/data/content";
import type { BlogPost } from "@/data/blog";

function Script({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function LocalBusinessJsonLd() {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": ["AutoRepair", "LocalBusiness"],
        "@id": `${site.url}/#business`,
        name: site.name,
        url: site.url,
        description:
          "Three-generation family workshop in Worli, Mumbai for premium car upholstery, luxury and vintage interior restoration, roof-liner repair and accessible swivel seating.",
        telephone: site.phone,
        email: site.email,
        foundingDate: "1950",
        taxID: site.gstin,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${site.address.line1}, ${site.address.line2}, ${site.address.line3}`,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        areaServed: { "@type": "City", name: "Mumbai" },
        priceRange: "₹₹",
        hasMap: site.profiles.googleMaps,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: site.hours.opens,
            closes: site.hours.closes,
          },
        ],
        sameAs: [site.profiles.googleMaps, site.profiles.youtube],
      }}
    />
  );
}

export function FaqJsonLd({ faqs }: { faqs: FAQ[] }) {
  if (!faqs.length) return null;
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
  );
}

export function ArticleJsonLd({ post }: { post: BlogPost }) {
  const url = `${site.url}/blog/${post.slug}`;
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        mainEntityOfPage: url,
        url,
        image: `${site.url}/opengraph-image.jpg`,
        author: { "@type": "Organization", name: site.name, url: site.url },
        publisher: { "@id": `${site.url}/#business` },
      }}
    />
  );
}
