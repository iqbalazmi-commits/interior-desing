import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.spacedesigning.co.uk";
  return ["", "/about", "/services", "/portfolio", "/contact"].map((path) => ({
    url: `${base}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.8,
  }));
}
