import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const pages = ["", "/program", "/strata-councils", "/standards", "/about", "/register", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p === "/privacy" ? 0.2 : 0.8,
  }));
}
