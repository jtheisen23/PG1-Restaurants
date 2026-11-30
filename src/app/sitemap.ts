import type { MetadataRoute } from "next";
import { brands } from "@/content/site";

const BASE = "https://www.pg1restaurants.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/brands", "/leadership", "/careers", "/careers/apply", "/contact"];

  return [
    ...routes.map((route) => ({
      url: `${BASE}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...brands.map((b) => ({
      url: `${BASE}/brands/${b.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
