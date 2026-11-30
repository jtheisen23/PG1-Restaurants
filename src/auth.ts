import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

/**
 * Google Workspace SSO for the PG1 intranet.
 *
 * Access is restricted twice over: Google must authenticate the user, and the
 * resulting email must sit in one of ALLOWED_EMAIL_DOMAINS. The `hd` parameter
 * is only a UI hint from Google — it is not a security control — so the real
 * check happens in the signIn callback below.
 */

function parseList(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export const allowedDomains = parseList(
  process.env.ALLOWED_EMAIL_DOMAINS ?? "pg1restaurants.com",
);

/** Optional. When empty, any signed-in staff member may open /manage. */
export const managerEmails = parseList(process.env.MANAGER_EMAILS);

/** Every secret must be present, or the intranet stays locked. */
export const authConfigured = Boolean(
  process.env.AUTH_GOOGLE_ID &&
    process.env.AUTH_GOOGLE_SECRET &&
    process.env.AUTH_SECRET,
);

export function emailAllowed(email: string | null | undefined): boolean {
  if (!email) return false;
  const domain = email.toLowerCase().split("@")[1];
  return Boolean(domain) && allowedDomains.includes(domain);
}

export function isManager(email: string | null | undefined): boolean {
  if (!email) return false;
  // No list configured — any authenticated staff member counts as a manager.
  if (managerEmails.length === 0) return true;
  return managerEmails.includes(email.toLowerCase());
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      authorization: {
        params: {
          // Hints the Workspace account chooser; NOT a security boundary.
          hd: allowedDomains[0],
          prompt: "select_account",
        },
      },
    }),
  ],
  pages: { signIn: "/signin", error: "/signin" },
  session: { strategy: "jwt", maxAge: 60 * 60 * 12 },
  callbacks: {
    signIn({ profile }) {
      // Google sets email_verified false for some edge cases; refuse those.
      if (profile && profile.email_verified === false) return false;
      return emailAllowed(profile?.email);
    },
    jwt({ token }) {
      token.isManager = isManager(token.email);
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.isManager = Boolean(token.isManager);
      }
      return session;
    },
  },
});
