import type { Metadata } from "next";
import { auth } from "@/auth";
import { IntranetHeader, Tile, TileGrid } from "@/components/intranet";
import { SignOutButton } from "@/components/sign-out-button";
import { Section } from "@/components/ui";
import { systems } from "@/content/intranet";

export const metadata: Metadata = {
  title: "Crew",
  robots: { index: false, follow: false },
};

export default async function CrewPage() {
  const session = await auth();
  const firstName = session?.user?.name?.split(" ")[0];

  return (
    <>
      <IntranetHeader
        eyebrow="Crew"
        title={firstName ? `Hi, ${firstName}.` : "Crew"}
        lede="Everything you need day to day — onboarding, who to contact, and the forms that used to live on sticky notes."
      />

      <Section>
        <TileGrid>
          <Tile
            href="/crew/new-hire"
            title="New hire info"
            body="Uniform standards, payroll setup, the apps you need, and what we expect."
          />
          <Tile
            href="/crew/who-to-contact"
            title="Who to contact"
            body="Chain of command — who to go to, and when to go straight to HR."
          />
          <Tile
            href="/crew/forms"
            title="Forms"
            body="W2 requests, direct deposit changes and the resignation form."
          />
          {systems.map((s) => (
            <Tile key={s.name} href={s.url} title={s.name} body={s.purpose} external />
          ))}
        </TileGrid>

        {/* The Management area has its own shared password, so this is a
            signpost rather than a permission check. */}
        <div className="mt-12">
          <Tile
            href="/manage"
            title="Management →"
            body="Priorities, quick links, request forms, contacts and shared files. Asks for the management password."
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
