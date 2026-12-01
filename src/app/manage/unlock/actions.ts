"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  MANAGE_COOKIE,
  MANAGE_MAX_AGE,
  createManageToken,
  manageGateConfigured,
  passwordMatches,
} from "@/manage-gate";

export type UnlockState = { error?: string };

/** Only ever send people to a path on this site, never to a supplied origin. */
function safeNext(value: FormDataEntryValue | null): string {
  const path = typeof value === "string" ? value : "";
  if (!path.startsWith("/") || path.startsWith("//")) return "/manage";
  if (path.startsWith("/manage/unlock")) return "/manage";
  return path;
}

export async function unlockAction(
  _previous: UnlockState,
  formData: FormData,
): Promise<UnlockState> {
  if (!manageGateConfigured) {
    return { error: "The management area isn’t configured on this deployment yet." };
  }

  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("callbackUrl"));

  if (!(await passwordMatches(password))) {
    // A deliberate pause. It won't stop a determined attacker, but it makes
    // guessing a shared password over the open internet far slower.
    await new Promise((resolve) => setTimeout(resolve, 700));
    return { error: "That password isn’t right." };
  }

  const store = await cookies();
  store.set(MANAGE_COOKIE, await createManageToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MANAGE_MAX_AGE,
  });

  // Outside the checks above, so Next's redirect signal isn't swallowed.
  redirect(next);
}

export async function lockAction(): Promise<void> {
  const store = await cookies();
  store.delete(MANAGE_COOKIE);
  redirect("/");
}
