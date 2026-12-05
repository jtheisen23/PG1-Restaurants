import type { NextConfig } from "next";

/**
 * The crew and management areas used to be single pages for the whole group.
 * They are per brand now, and everything that existed before was Jersey
 * Mike’s, so old links land there.
 */
const JM_CREW = "/crew/jersey-mikes";
const JM_MANAGE = "/manage/jersey-mikes";

const intranetRedirects = [
  // The first version of this rebuild.
  { source: "/crew/new-hire", destination: `${JM_CREW}/new-hire` },
  { source: "/crew/who-to-contact", destination: `${JM_CREW}/who-to-contact` },
  { source: "/crew/forms", destination: `${JM_CREW}/forms` },
  { source: "/manage/requests", destination: `${JM_MANAGE}/requests` },
  { source: "/manage/who-to-contact", destination: `${JM_MANAGE}/who-to-contact` },
  { source: "/manage/contacts", destination: `${JM_MANAGE}/contacts` },
  { source: "/manage/files", destination: `${JM_MANAGE}/files` },

  // The old Wix site's Jersey Mike's pages, for when the domain moves here.
  { source: "/jm", destination: "/brands/jersey-mikes" },
  { source: "/about-4", destination: `${JM_CREW}/new-hire` },
  { source: "/employee-number", destination: `${JM_CREW}/forms#w2` },
  { source: "/direct-deposit-changes", destination: `${JM_CREW}/forms#direct-deposit` },
  { source: "/resignation-form", destination: `${JM_CREW}/forms#resignation` },
  { source: "/copy-of-who-to-contact", destination: `${JM_CREW}/who-to-contact` },
  { source: "/about-3", destination: JM_MANAGE },
  { source: "/about-5", destination: `${JM_MANAGE}/hr` },
  { source: "/about-4-1", destination: `${JM_MANAGE}/who-to-contact` },
  { source: "/about-3-3", destination: `${JM_MANAGE}/requests` },
  { source: "/about-3-2", destination: `${JM_MANAGE}/contacts` },
  { source: "/team-4-2", destination: `${JM_MANAGE}/files` },
  { source: "/glossary", destination: `${JM_MANAGE}/glossary` },
  { source: "/faq", destination: `${JM_MANAGE}/faq` },
];

/**
 * The old Dave’s Hot Chicken site, inspiredhc.com. Only applies to requests for
 * that host, so these paths are untouched on pg1restaurants.com — they matter
 * if that domain is ever pointed at this site.
 */
const DHC = "/brands/daves-hot-chicken";
const DHC_MANAGE = "/manage/daves-hot-chicken";
const inspiredHost = [{ type: "host" as const, value: "(www\\.)?inspiredhc\\.com" }];

const dhcRedirects = [
  { source: "/", destination: DHC },
  { source: "/management", destination: DHC_MANAGE },
  { source: "/hr", destination: `${DHC_MANAGE}/hr` },
  { source: "/requests", destination: `${DHC_MANAGE}/requests` },
  { source: "/contact-9", destination: "/careers/apply" },
].map((r) => ({ ...r, has: inspiredHost }));

const nextConfig: NextConfig = {
  images: {
    /**
     * Next 16 only honours quality values listed here. Team headshots are
     * small circles cut from already-compressed source files, so re-encoding
     * them at the default 75 compounds the artifacts visibly.
     */
    qualities: [75, 90],
  },

  // Temporary (307), so they can change again as more brands move over.
  async redirects() {
    return [...intranetRedirects, ...dhcRedirects].map((r) => ({ ...r, permanent: false }));
  },
};

export default nextConfig;
