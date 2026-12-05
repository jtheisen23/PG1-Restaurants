import type { Metadata } from "next";
import { FormCard, IntranetHeader } from "@/components/intranet";
import { Section } from "@/components/ui";
import { manageHref } from "@/content/intranet";
import { loadManage } from "@/lib/intranet-page";

/** Form URLs are read per request, so changing one in Vercel needs no redeploy. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "HR Center",
  robots: { index: false, follow: false },
};

export default async function HrCenterPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand, intranet, slug } = await loadManage(params, "/hr");
  const hrForms = intranet.forms.filter((f) => f.section === "hr");
  const { hrNote } = intranet;

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Management`}
        title="HR Center"
        lede="These run on Google Forms, so responses land in Sheets with an audit trail."
        back={{ href: manageHref(slug), label: "Management" }}
      />

      <Section>
        {hrNote ? (
          <p className="mb-8 text-sm leading-relaxed muted">
            {hrNote.text}{" "}
            <a
              href={`mailto:${hrNote.email}`}
              className="font-semibold"
              style={{ color: "var(--accent)" }}
            >
              {hrNote.email}
            </a>
          </p>
        ) : null}
        <div className="grid gap-6 lg:grid-cols-3">
          {hrForms.map((form) => (
            <FormCard key={form.id} form={form} hrEmail={intranet.hrEmail} />
          ))}
        </div>
      </Section>
    </>
  );
}
