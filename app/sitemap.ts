import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.spacedesigning.co.uk";
  const paths = ["", "/about", "/services", "/portfolio", "/contact", "/interior-designer-london", "/services/residential-interior-design-london", "/services/commercial-interior-design-london", "/services/turnkey-design-build-london", "/services/bespoke-furniture-joinery-london"];
  return paths.map((path) => ({ url: `${base}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.8 }));
}
