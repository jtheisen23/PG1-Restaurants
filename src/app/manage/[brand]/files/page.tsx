import type { Metadata } from "next";
import { IntranetHeader, Tile, TileGrid } from "@/components/intranet";
import { Section } from "@/components/ui";
import { manageHref } from "@/content/intranet";
import { loadManage } from "@/lib/intranet-page";

export const metadata: Metadata = {
  title: "Misc. files",
  robots: { index: false, follow: false },
};

export default async function FilesPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand, intranet, slug } = await loadManage(params, "/files");

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Management`}
        title="Misc. files"
        lede="Guides, worksheets and the shared Drive. Drive permissions still apply — this page is only an index."
        back={{ href: manageHref(slug), label: "Management" }}
      />

      <Section>
        <TileGrid>
          {intranet.miscFiles.map((f) => (
            <Tile key={f.name} href={f.url} title={f.name} body={f.body ?? ""} external />
          ))}
        </TileGrid>

        <h2 className="display mt-14 text-2xl">More from the shared Drive</h2>
        <div className="mt-6">
          <TileGrid>
            {intranet.driveResources.map((r) => (
              <Tile key={r.name} href={r.url} title={r.name} body="Google Drive" external />
            ))}
          </TileGrid>
        </div>

        <h2 className="display mt-14 text-2xl">Systems</h2>
        <div className="mt-6">
          <TileGrid>
            {intranet.systems.map((s) => (
              <Tile key={s.name} href={s.url} title={s.name} body={s.purpose} external />
            ))}
          </TileGrid>
        </div>
      </Section>
    </>
  );
}
