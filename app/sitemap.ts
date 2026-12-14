import type { MetadataRoute } from "next";
import { SERVICES, SITE } from "@/lib/config";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/industries", "/solutions", "/case-studies", "/pricing", "/about", "/contact", "/book-call", "/free-audit", "/privacy", ...SERVICES.map((s) => `/services/${s.slug}`)];
  return pages.map((p) => ({ url: `${SITE.url}${p}`, lastModified: new Date() }));
}
