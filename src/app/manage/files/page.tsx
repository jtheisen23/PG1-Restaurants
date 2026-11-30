import type { Metadata } from "next";
import { IntranetHeader, Tile, TileGrid } from "@/components/intranet";
import { Section } from "@/components/ui";
import { driveResources, systems } from "@/content/intranet";

export const metadata: Metadata = {
  title: "Files & guides",
  robots: { index: false, follow: false },
};

export default function FilesPage() {
  return (
    <>
      <IntranetHeader
        eyebrow="Management"
        title="Files & guides"
        lede="Shared Drive folders and the systems we run on. Drive permissions still apply — this page is only an index."
        back={{ href: "/manage", label: "Management" }}
      />

      <Section>
        <h2 className="display text-2xl">Google Drive</h2>
        <div className="mt-6">
          <TileGrid>
            {driveResources.map((r) => (
              <Tile key={r.name} href={r.url} title={r.name} body="Google Drive" external />
            ))}
          </TileGrid>
        </div>

        <h2 className="display mt-14 text-2xl">Systems</h2>
        <div className="mt-6">
          <TileGrid>
            {systems.map((s) => (
              <Tile key={s.name} href={s.url} title={s.name} body={s.purpose} external />
            ))}
          </TileGrid>
        </div>
      </Section>
    </>
  );
}
