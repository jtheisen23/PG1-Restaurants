import type { Metadata } from "next";
import { FormCard, IntranetHeader } from "@/components/intranet";
import { Card, Section } from "@/components/ui";
import { manageHref } from "@/content/intranet";
import { loadManage } from "@/lib/intranet-page";

/** Form URLs are read per request, so changing one in Vercel needs no redeploy. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Requests",
  robots: { index: false, follow: false },
};

export default async function RequestsPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand, intranet, slug } = await loadManage(params, "/requests");
  const requestForms = intranet.forms.filter((f) => f.section === "requests");
  const { maintenance } = intranet;

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Management`}
        title="Requests"
        lede="These run on Google Forms, so responses land in Sheets with an audit trail."
        back={{ href: manageHref(slug), label: "Management" }}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {requestForms.map((form) => (
            <FormCard key={form.id} form={form} />
          ))}
        </div>

        <div id="maintenance" className="mt-12 scroll-mt-24">
          <Card>
            <h2 className="display text-2xl">Maintenance needs</h2>
            <p className="mt-3 text-sm leading-relaxed muted">{maintenance.note}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={maintenance.portal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
              >
                Open the MaintainX request portal ↗
              </a>
              <p className="text-sm leading-relaxed muted">
                Urgent? Call {maintenance.urgent.name} on{" "}
                <a
                  href={`tel:${maintenance.urgent.phone.replace(/\D/g, "")}`}
                  className="font-semibold"
                  style={{ color: "var(--accent)" }}
                >
                  {maintenance.urgent.phone}
                </a>{" "}
                after submitting a request.
              </p>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
