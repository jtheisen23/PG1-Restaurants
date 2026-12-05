import type { Metadata } from "next";
import Link from "next/link";
import { Card, Container } from "@/components/ui";
import { BrandPicker } from "@/components/intranet";
import {
  brandsWithIntranet,
  brandsWithoutIntranet,
  crewHref,
  intranetForBrand,
  manageHref,
} from "@/content/intranet";
import { brandSlugFromManagePath, intranetIdForBrand } from "@/intranet-access";
import { manageGateConfigured } from "@/manage-gate";
import { UnlockForm } from "./unlock-form";

/** Reads the password variables at request time, so rotating one needs no redeploy. */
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
    callbackUrl && callbackUrl.startsWith("/manage/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : undefined;
  const slug = next ? brandSlugFromManagePath(next) : undefined;
  const found = slug ? intranetForBrand(slug) : undefined;
  const scope = slug ? intranetIdForBrand(slug) : undefined;

  // No brand to unlock: send them to pick one, which brings them back here.
  if (!found || !scope || !slug || !next) {
    return (
      <Container>
        <div className="mx-auto max-w-3xl py-20 sm:py-28">
          <h1 className="display text-3xl">Management</h1>
          <p className="mt-4 mb-10 text-sm leading-relaxed muted">
            Each brand has its own Management area and password. Choose yours.
          </p>
          <BrandPicker
            brands={brandsWithIntranet}
            hrefFor={(s) => manageHref(s)}
            action="Management"
            missing={brandsWithoutIntranet}
          />
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="mx-auto max-w-md py-20 sm:py-28">
        <Card>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase muted">
            {found.brand.displayName}
          </p>
          <h1 className="display mt-3 text-3xl">Management</h1>
          <p className="mt-4 text-sm leading-relaxed muted">
            This area is password protected. Ask your Director of Operations if
            you don&rsquo;t have the {found.brand.displayName} management password.
          </p>

          {manageGateConfigured(scope) ? (
            <UnlockForm callbackUrl={next} />
          ) : (
            <p className="mt-6 text-sm leading-relaxed muted">
              The management password hasn&rsquo;t been set on this deployment
              yet, so nothing here is reachable. Whoever administers the site
              needs to set it — see the README.
            </p>
          )}
        </Card>

        {found.intranet.crew ? (
          <p className="mt-6 text-center text-sm muted">
            Looking for the crew area?{" "}
            <Link href={crewHref(slug)} className="font-semibold" style={{ color: "var(--accent)" }}>
              Sign in with Google
            </Link>
          </p>
        ) : null}
      </div>
    </Container>
  );
}
