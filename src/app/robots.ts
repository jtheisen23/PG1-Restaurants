import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /crew is behind SSO and /manage behind a password; keep both out
      // of indexes regardless.
      disallow: ["/crew", "/manage", "/signin", "/locked", "/api/"],
    },
    sitemap: "https://www.pg1restaurants.com/sitemap.xml",
  };
}
