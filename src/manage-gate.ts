/**
 * Shared-password gate for each brand's Management area.
 *
 * /crew stays on Google Workspace SSO. /manage/<brand> is opened with a shared
 * password instead, matching how the old sites gated it. Each intranet has its
 * own password and its own cookie, and every token is bound to the intranet it
 * was issued for, so unlocking Jersey Mike's never opens another brand.
 *
 * The cookie is a signed, expiring token rather than the password itself, so a
 * stolen cookie can't be turned back into the password and every token dies on
 * its own schedule. Everything here runs on the Edge runtime (middleware), so
 * it uses Web Crypto rather than node:crypto.
 *
 * Caveats worth knowing, since a shared password is weaker than SSO:
 *  - Everyone on a brand uses the same secret, so there is no record of who
 *    came in and no way to revoke one person. Rotating a brand's password
 *    locks out everyone on that brand.
 *  - Changing AUTH_SECRET invalidates every outstanding token immediately,
 *    which is the fast way to kick everybody out.
 */

import { managePasswordFor, type IntranetId } from "./intranet-access";

const encoder = new TextEncoder();

export const manageCookieName = (scope: IntranetId) => `pg1_manage_${scope}`;

/** 30 days. Long enough that managers aren't retyping it every shift. */
export const MANAGE_MAX_AGE = 60 * 60 * 24 * 30;

/** Both must be set, or that Management area stays closed. */
export function manageGateConfigured(scope: IntranetId): boolean {
  return Boolean(managePasswordFor(scope) && process.env.AUTH_SECRET);
}

function base64url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(message: string): Promise<string> {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is not set");
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return base64url(new Uint8Array(signature));
}

/** Compares two equal-length strings without leaking where they diverge. */
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * Both sides are hashed first, so the comparison is over two fixed-length
 * digests and reveals nothing about the real password's length.
 */
export async function passwordMatches(
  scope: IntranetId,
  input: string,
): Promise<boolean> {
  const expected = managePasswordFor(scope);
  if (!expected || !process.env.AUTH_SECRET) return false;
  const [given, want] = await Promise.all([
    hmac(`pw:${input}`),
    hmac(`pw:${expected}`),
  ]);
  return timingSafeEqual(given, want);
}

export async function createManageToken(
  scope: IntranetId,
  now = Date.now(),
): Promise<string> {
  const expiresAt = now + MANAGE_MAX_AGE * 1000;
  return `${expiresAt}.${await hmac(`manage:${scope}:${expiresAt}`)}`;
}

export async function manageTokenValid(
  scope: IntranetId,
  token: string | undefined,
  now = Date.now(),
): Promise<boolean> {
  if (!token || !process.env.AUTH_SECRET) return false;

  const separator = token.indexOf(".");
  if (separator < 1) return false;

  const expiresAt = token.slice(0, separator);
  const signature = token.slice(separator + 1);

  // Reject anything that isn't a plain integer before doing crypto work.
  if (!/^\d{1,15}$/.test(expiresAt)) return false;
  if (Number(expiresAt) <= now) return false;

  return timingSafeEqual(signature, await hmac(`manage:${scope}:${expiresAt}`));
}
