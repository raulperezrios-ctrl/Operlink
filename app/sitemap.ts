import type { MetadataRoute } from "next";
import { posts } from "./blog/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://operlink.mx";
  return [
    { url: base, lastModified: new Date() },
    { url: base + "/registro-operador", lastModified: new Date() },
    { url: base + "/blog", lastModified: new Date() },
    ...posts.map((p) => ({
      url: base + "/blog/" + p.slug,
      lastModified: new Date(p.date),
    })),
  ];
}
