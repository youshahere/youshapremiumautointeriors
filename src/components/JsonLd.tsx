import { site } from "@/data/site";
import type { FAQ } from "@/data/content";
import type { BlogPost } from "@/data/blog";
import { services, type Service } from "@/data/services";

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
        alternateName: ["Yousha", "Yousha Auto Interiors"],
        url: site.url,
        logo: `${site.url}/images/brand/yousha-logo.png`,
        image: `${site.url}/opengraph-image.jpg`,
        slogan: site.tagline,
        description:
          "Three-generation family workshop in Worli, Mumbai for car roof lining (headliner) repair, car seat repair and custom seat covers, premium and luxury car upholstery, vintage interior restoration and accessible swivel seating. Pickup and drop available across Mumbai.",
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
        geo: { "@type": "GeoCoordinates", latitude: 18.9964, longitude: 72.8225 },
        areaServed: [
          { "@type": "City", name: "Mumbai" },
          { "@type": "City", name: "Navi Mumbai" },
          { "@type": "City", name: "Thane" },
        ],
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, Credit Card, Debit Card, UPI",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: site.phone,
          email: site.email,
          areaServed: "IN",
        },
        knowsAbout: [
          "Car roof lining repair",
          "Car headliner replacement",
          "Sagging roof liner repair",
          "Car seat repair",
          "Custom car seat covers",
          "Car upholstery",
          "Luxury car interiors",
          "Vintage car interior restoration",
          "Accessible swivel seats",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Car interior services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.navLabel, url: `${site.url}/services/${s.slug}` },
          })),
        },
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

/** Per-service schema: what the page offers, who provides it, where. */
export function ServiceJsonLd({ service }: { service: Service }) {
  const url = `${site.url}/services/${service.slug}`;
  return (
    <>
      <Script
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: service.navLabel,
          serviceType: service.seo.keyword,
          description: service.seo.description,
          url,
          provider: { "@id": `${site.url}/#business` },
          areaServed: { "@type": "City", name: "Mumbai" },
        }}
      />
      <Script
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
            { "@type": "ListItem", position: 3, name: service.navLabel, item: url },
          ],
        }}
      />
    </>
  );
}
