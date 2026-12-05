import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { intranetForBrand } from "@/content/intranet";
import { intranetIdForBrand } from "@/intranet-access";
import { manageCookieName, manageTokenValid } from "@/manage-gate";

type Params = Promise<{ brand: string }>;

/**
 * Crew pages: the brand and its crew content, or a 404 for a brand without a
 * crew area. SSO is the middleware’s job.
 */
export async function loadCrew(params: Params) {
  const { brand: slug } = await params;
  const found = intranetForBrand(slug);
  const crew = found?.intranet.crew;
  if (!found || !crew) notFound();
  return { ...found, crew, slug };
}

/**
 * A section some brands don’t have. Its page 404s rather than render empty,
 * and its tile isn’t shown, so this only matters for a typed-in URL.
 */
export function present<T>(value: T | undefined): T {
  if (value === undefined || (Array.isArray(value) && value.length === 0)) notFound();
  return value;
}

/**
 * Management pages: as loadCrew, and the brand’s management cookie must be
 * valid. The middleware already checks this; checking again here means the
 * page can never render on a path the middleware read differently.
 */
export async function loadManage(params: Params, path = "") {
  const { brand: slug } = await params;
  const found = intranetForBrand(slug);
  const scope = intranetIdForBrand(slug);
  if (!found || !scope) notFound();

  const token = (await cookies()).get(manageCookieName(scope))?.value;
  if (!(await manageTokenValid(scope, token))) {
    const callbackUrl = encodeURIComponent(`/manage/${slug}${path}`);
    redirect(`/manage/unlock?callbackUrl=${callbackUrl}`);
  }

  return { ...found, slug };
}
