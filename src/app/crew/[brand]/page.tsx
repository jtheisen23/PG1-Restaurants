import type { Metadata } from "next";
import { auth } from "@/auth";
import { IntranetHeader, Tile, TileGrid } from "@/components/intranet";
import { SignOutButton } from "@/components/sign-out-button";
import { Section } from "@/components/ui";
import { brandsWithIntranet, crewHref, intranetForBrand, manageHref } from "@/content/intranet";
import { loadCrew } from "@/lib/intranet-page";

type Props = { params: Promise<{ brand: string }> };

export function generateStaticParams() {
  return brandsWithIntranet.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand } = await params;
  const name = intranetForBrand(brand)?.brand.displayName;
  return { title: name ? `${name} crew` : "Crew", robots: { index: false, follow: false } };
}

export default async function CrewPage({ params }: Props) {
  const { brand, intranet, slug } = await loadCrew(params);
  const session = await auth();
  const firstName = session?.user?.name?.split(" ")[0];

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Crew`}
        title={firstName ? `Hi, ${firstName}.` : "Crew"}
        lede="Everything you need day to day — onboarding, who to contact, and the forms that used to live on sticky notes."
        back={{ href: "/crew", label: "All brands" }}
      />

      <Section>
        <TileGrid>
          <Tile
            href={crewHref(slug, "/new-hire")}
            title="New hire info"
            body="Uniform standards, payroll setup, the apps you need, and what we expect."
          />
          <Tile
            href={crewHref(slug, "/who-to-contact")}
            title="Who to contact"
            body="FAQ: the chain of command — who to go to, and when to go straight to HR."
          />
          <Tile
            href={crewHref(slug, "/forms")}
            title="Forms"
            body="W2 requests, direct deposit changes and the resignation form."
          />
          {intranet.systems.map((s) => (
            <Tile key={s.name} href={s.url} title={s.name} body={s.purpose} external />
          ))}
        </TileGrid>

        {/* The Management area has its own shared password, so this is a
            signpost rather than a permission check. */}
        <div className="mt-12">
          <Tile
            href={manageHref(slug)}
            title="Management →"
            body={`HR Center, requests, contacts, files and the glossary. Asks for the ${brand.displayName} management password.`}
          />
        </div>

        <div
          className="mt-12 flex items-center justify-between gap-4 border-t pt-6"
          style={{ borderColor: "var(--line)" }}
        >
          <p className="text-sm muted">Signed in as {session?.user?.email}</p>
          <SignOutButton />
        </div>
      </Section>
    </>
  );
}
