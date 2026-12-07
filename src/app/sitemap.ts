import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = absoluteUrl("/");
  return url ? [{ url, changeFrequency: "monthly", priority: 1 }] : [];
}
