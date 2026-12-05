import type { Metadata } from "next";
import { FormCard, IntranetHeader } from "@/components/intranet";
import { Section } from "@/components/ui";
import { crewHref } from "@/content/intranet";
import { loadCrew } from "@/lib/intranet-page";

/**
 * Read the Google Form URLs per request rather than baking them in at build
 * time, so changing one in Vercel takes effect without a redeploy. These pages
 * sit behind auth and render a handful of cards, so the cost is negligible.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Forms",
  robots: { index: false, follow: false },
};

export default async function CrewFormsPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand, intranet, slug } = await loadCrew(params);
  const crewForms = intranet.forms.filter((f) => f.section === "crew");

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Crew`}
        title="Forms"
        lede="These run on Google Forms, so your submission stays inside PG1's Google Workspace."
        back={{ href: crewHref(slug), label: "Crew" }}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {crewForms.map((form) => (
            <FormCard key={form.id} form={form} hrEmail={intranet.hrEmail} />
          ))}
        </div>
      </Section>
    </>
  );
}
