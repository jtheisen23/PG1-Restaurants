import type { Metadata } from "next";
import { auth } from "@/auth";
import { IntranetHeader, Tile, TileGrid } from "@/components/intranet";
import { SignOutButton } from "@/components/sign-out-button";
import { Section } from "@/components/ui";
import { maintenance } from "@/content/intranet";

export const metadata: Metadata = {
  title: "Management",
  robots: { index: false, follow: false },
};

export default async function ManagePage() {
  const session = await auth();

  return (
    <>
      <IntranetHeader
        eyebrow="Management"
        title="Management"
        lede="Store directory, vendor support, request forms and shared files."
        back={{ href: "/crew", label: "Crew" }}
      />

      <Section>
        <TileGrid>
          <Tile
            href="/manage/contacts"
            title="Contacts"
            body="Every store's phone number, plus third-party and vendor support lines."
          />
          <Tile
            href="/manage/requests"
            title="Requests"
            body="Store needs, credits, PTO, marketing, spirit nights, hiring and training."
          />
          <Tile
            href="/manage/files"
            title="Files & guides"
            body="Manager guides, policy guides, training material and shared Drive folders."
          />
          <Tile
            href={maintenance.portal}
            title="Maintenance requests"
            body={maintenance.note}
            external
          />
        </TileGrid>

        <p className="mt-8 text-sm leading-relaxed muted">
          Urgent maintenance? Call {maintenance.urgent.name} on{" "}
          <a
            href={`tel:${maintenance.urgent.phone.replace(/\D/g, "")}`}
            className="font-semibold"
            style={{ color: "var(--accent)" }}
          >
            {maintenance.urgent.phone}
          </a>{" "}
          after submitting a request.
        </p>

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
