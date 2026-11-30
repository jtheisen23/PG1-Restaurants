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

export default async function CrewPage({
  searchParams,
}: {
  searchParams: Promise<{ denied?: string }>;
}) {
  const [session, { denied }] = await Promise.all([auth(), searchParams]);
  const firstName = session?.user?.name?.split(" ")[0];

  return (
    <>
      <IntranetHeader
        eyebrow="Crew"
        title={firstName ? `Hi, ${firstName}.` : "Crew"}
        lede="Everything you need day to day — onboarding, who to contact, and the forms that used to live on sticky notes."
      />

      <Section>
        {denied === "manage" ? (
          <p
            className="mb-8 rounded-xl border p-4 text-sm leading-relaxed"
            style={{ borderColor: "var(--accent)" }}
            role="alert"
          >
            The management area is limited to Directors of Operations and above.
            If you need access, contact your DO.
          </p>
        ) : null}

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

        {session?.user?.isManager ? (
          <div className="mt-12">
            <Tile
              href="/manage"
              title="Management →"
              body="Store directory, vendor contacts, request forms and shared files."
            />
          </div>
        ) : null}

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
