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

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Management`}
        title="HR Center"
        lede="These run on Google Forms, so responses land in Sheets with an audit trail."
        back={{ href: manageHref(slug), label: "Management" }}
      />

      <Section>
        <p className="mb-8 text-sm leading-relaxed muted">
          {intranet.hrNote.text}{" "}
          <a
            href={`mailto:${intranet.hrNote.email}`}
            className="font-semibold"
            style={{ color: "var(--accent)" }}
          >
            {intranet.hrNote.email}
          </a>
        </p>
        <div className="grid gap-6 lg:grid-cols-3">
          {hrForms.map((form) => (
            <FormCard key={form.id} form={form} />
          ))}
        </div>
      </Section>
    </>
  );
}
