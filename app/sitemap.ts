import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://vote.samkiel.dev", lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];
}
