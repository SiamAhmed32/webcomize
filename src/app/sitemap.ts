import type { MetadataRoute } from "next";
import { allArticles } from "@/data/more-articles";
import { services } from "@/data/services";
import { allWork } from "@/data/work";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/work",
    ...allWork.map((w) => `/work/${w.id}`),
    "/services",
    ...services.map((s) => `/services/${s.id}`),
    "/insights",
    ...allArticles.map((a) => `/insights/${a.slug}`),
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({ url: `${site.url}${path || "/"}` }));
}
