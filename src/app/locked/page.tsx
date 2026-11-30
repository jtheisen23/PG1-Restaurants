import type { Metadata } from "next";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Intranet locked",
  robots: { index: false, follow: false },
};

/**
 * Shown when Google SSO env vars are missing. The middleware rewrites every
 * protected route here, so an unconfigured deployment exposes nothing.
 */
export default function LockedPage() {
  return (
    <Container>
      <div className="mx-auto max-w-lg py-24 text-center sm:py-32">
        <p className="display text-5xl" style={{ color: "var(--accent)" }}>
          Locked
        </p>
        <h1 className="display mt-5 text-3xl">The intranet isn&rsquo;t configured yet.</h1>
        <p className="mt-4 text-base leading-relaxed muted">
          Google Workspace sign-in hasn&rsquo;t been set up on this deployment, so
          the crew and management areas stay closed. Nothing is exposed.
        </p>
        <p className="mt-4 text-sm leading-relaxed muted">
          Whoever administers the site needs to set <code>AUTH_GOOGLE_ID</code>,{" "}
          <code>AUTH_GOOGLE_SECRET</code> and <code>AUTH_SECRET</code>. See the
          README.
        </p>
      </div>
    </Container>
  );
}
