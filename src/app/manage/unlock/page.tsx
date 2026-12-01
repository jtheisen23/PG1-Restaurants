import type { Metadata } from "next";
import Link from "next/link";
import { Card, Container } from "@/components/ui";
import { manageGateConfigured } from "@/manage-gate";
import { UnlockForm } from "./unlock-form";

/** Reads MANAGE_PASSWORD at request time, so rotating it needs no redeploy. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Management",
  robots: { index: false, follow: false },
};

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  const next =
    callbackUrl && callbackUrl.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/manage";

  return (
    <Container>
      <div className="mx-auto max-w-md py-20 sm:py-28">
        <Card>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase muted">
            PG1 Restaurants
          </p>
          <h1 className="display mt-3 text-3xl">Management</h1>
          <p className="mt-4 text-sm leading-relaxed muted">
            This area is password protected. Ask your Director of Operations if
            you don&rsquo;t have the password.
          </p>

          {manageGateConfigured ? (
            <UnlockForm callbackUrl={next} />
          ) : (
            <p className="mt-6 text-sm leading-relaxed muted">
              The management password hasn&rsquo;t been set on this deployment
              yet, so nothing here is reachable. Whoever administers the site
              needs to set <code>MANAGE_PASSWORD</code>.
            </p>
          )}
        </Card>

        <p className="mt-6 text-center text-sm muted">
          Looking for the crew area?{" "}
          <Link href="/crew" className="font-semibold" style={{ color: "var(--accent)" }}>
            Sign in with Google
          </Link>
        </p>
      </div>
    </Container>
  );
}
