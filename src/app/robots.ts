import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The intranet is behind SSO, but keep it out of indexes too.
      disallow: ["/crew", "/manage", "/signin", "/locked", "/api/"],
    },
    sitemap: "https://www.pg1restaurants.com/sitemap.xml",
  };
}
