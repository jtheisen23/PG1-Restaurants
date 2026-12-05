import { brandBySlug, brands, type Brand } from "@/content/site";
import { intranetIdForBrand, intranetBrandSlugs, type IntranetId } from "@/intranet-access";
import { dhc } from "./dhc";
import { jm } from "./jm";
import type { Intranet } from "./types";

export type * from "./types";

const intranets: Record<IntranetId, Intranet> = { jm, dhc };

export type BrandIntranet = { brand: Brand; intranet: Intranet };

/** The brand and its crew & management content, or undefined if it has none. */
export function intranetForBrand(slug: string): BrandIntranet | undefined {
  const id = intranetIdForBrand(slug);
  const brand = brandBySlug(slug);
  if (!id || !brand) return undefined;
  return { brand, intranet: intranets[id] };
}

/** Brands with a crew & management area, in the site’s brand order. */
export const brandsWithIntranet = brands.filter((b) => intranetBrandSlugs.includes(b.slug));

/** Brands still without one, so the pickers can say so plainly. */
export const brandsWithoutIntranet = brands.filter((b) => !intranetBrandSlugs.includes(b.slug));

/** Some brands have management pages only, so the crew area has its own list. */
const hasCrew = (slug: string) => Boolean(intranetForBrand(slug)?.intranet.crew);
export const brandsWithCrew = brands.filter((b) => hasCrew(b.slug));
export const brandsWithoutCrew = brands.filter((b) => !hasCrew(b.slug));

export const crewHref = (slug: string, path = "") => `/crew/${slug}${path}`;
export const manageHref = (slug: string, path = "") => `/manage/${slug}${path}`;

/**
 * Intranet content links to other intranet pages as `@crew/…` or `@manage/…`,
 * so one copy of the content works for every brand that shares it.
 */
export function resolveHref(href: string, slug: string): string {
  if (href.startsWith("@crew")) return crewHref(slug, href.slice("@crew".length));
  if (href.startsWith("@manage")) return manageHref(slug, href.slice("@manage".length));
  return href;
}

export const isExternal = (href: string) => /^https?:/.test(href);
