import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { posts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    "",
    "/about",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/accessible-seating",
    "/commercial-solutions",
    "/medical-upholstery",
    "/prices",
    "/gallery",
    "/faq",
    "/contact",
    ...(posts.length ? ["/blog", ...posts.map((p) => `/blog/${p.slug}`)] : []),
  ];
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/services/") ? 0.7 : 0.8,
  }));
}
