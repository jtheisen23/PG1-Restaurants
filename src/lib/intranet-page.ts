import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { intranetForBrand } from "@/content/intranet";
import { intranetIdForBrand } from "@/intranet-access";
import { manageCookieName, manageTokenValid } from "@/manage-gate";

type Params = Promise<{ brand: string }>;

/** Crew pages: the brand and its content, or a 404. SSO is the middleware’s job. */
export async function loadCrew(params: Params) {
  const { brand: slug } = await params;
  const found = intranetForBrand(slug);
  if (!found) notFound();
  return { ...found, slug };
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
