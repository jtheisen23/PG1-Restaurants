"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { brandSlugFromManagePath, intranetIdForBrand } from "@/intranet-access";
import {
  MANAGE_MAX_AGE,
  createManageToken,
  manageCookieName,
  manageGateConfigured,
  passwordMatches,
} from "@/manage-gate";

export type UnlockState = { error?: string };

/**
 * Only ever send people to a brand's management area on this site — never to
 * a supplied origin, and never back to the unlock form.
 */
function safeNext(value: FormDataEntryValue | null): string | undefined {
  const path = typeof value === "string" ? value : "";
  if (!path.startsWith("/manage/") || path.startsWith("//")) return undefined;
  if (path.startsWith("/manage/unlock")) return undefined;
  return path;
}

export async function unlockAction(
  _previous: UnlockState,
  formData: FormData,
): Promise<UnlockState> {
  // The password unlocks whichever brand the visitor was heading to, and only
  // that brand — the token is bound to its intranet.
  const next = safeNext(formData.get("callbackUrl"));
  const slug = next ? brandSlugFromManagePath(next) : undefined;
  const scope = slug ? intranetIdForBrand(slug) : undefined;
  if (!next || !scope) {
    return { error: "Choose your brand’s Management area first." };
  }

  if (!manageGateConfigured(scope)) {
    return { error: "This management area isn’t configured on this deployment yet." };
  }

  const password = String(formData.get("password") ?? "");

  if (!(await passwordMatches(scope, password))) {
    // A deliberate pause. It won't stop a determined attacker, but it makes
    // guessing a shared password over the open internet far slower.
    await new Promise((resolve) => setTimeout(resolve, 700));
    return { error: "That password isn’t right." };
  }

  const store = await cookies();
  store.set(manageCookieName(scope), await createManageToken(scope), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MANAGE_MAX_AGE,
  });

  // Outside the checks above, so Next's redirect signal isn't swallowed.
  redirect(next);
}

export async function lockAction(formData: FormData): Promise<void> {
  const slug = String(formData.get("brand") ?? "");
  const scope = intranetIdForBrand(slug);
  if (!scope) redirect("/");

  const store = await cookies();
  store.delete(manageCookieName(scope));
  redirect(`/brands/${slug}`);
}
