/**
 * Which brands have a crew & management area, and which password opens each
 * management area.
 *
 * Deliberately free of page content, because the middleware imports it and
 * runs on every intranet request.
 *
 * Several brands can share one intranet: MÓGŪ runs on exactly the same crew
 * and management pages, forms and password as Jersey Mike’s. Brands missing
 * from the map (Dog Haus, for now) have no area at all, and their
 * /crew/<slug> and /manage/<slug> URLs 404.
 */

export type IntranetId = "jm" | "dhc";

const BRAND_INTRANET = new Map<string, IntranetId>([
  ["jersey-mikes", "jm"],
  ["mogu", "jm"],
  ["daves-hot-chicken", "dhc"],
]);

export const intranetBrandSlugs = [...BRAND_INTRANET.keys()];

export function intranetIdForBrand(slug: string): IntranetId | undefined {
  return BRAND_INTRANET.get(slug);
}

/**
 * The management password for each intranet. Every intranet gets its own, so
 * one brand’s managers can’t open another brand’s area. On the old sites
 * these were different passwords too.
 *
 * Read with static property access rather than process.env[name], which is
 * not reliably populated in the middleware runtime.
 */
export function managePasswordFor(id: IntranetId): string | undefined {
  switch (id) {
    case "jm":
      return process.env.MANAGE_PASSWORD;
    case "dhc":
      return process.env.MANAGE_PASSWORD_DHC;
  }
}

/**
 * The brand slug a /manage/<slug>/… path belongs to, decoded the same way the
 * router decodes params. Without this, /manage/jersey%2Dmikes would look like
 * an unknown brand here yet render as jersey-mikes in the page.
 */
export function brandSlugFromManagePath(pathname: string): string | undefined {
  const segment = pathname.split("/")[2];
  if (!segment) return undefined;
  try {
    return decodeURIComponent(segment);
  } catch {
    return undefined;
  }
}
