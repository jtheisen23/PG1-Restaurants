import type { Metadata } from "next";
import { FormCard, IntranetHeader } from "@/components/intranet";
import { Section } from "@/components/ui";
import { forms } from "@/content/intranet";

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

export default function CrewFormsPage() {
  const crewForms = forms.filter((f) => f.audience === "crew");

  return (
    <>
      <IntranetHeader
        eyebrow="Crew"
        title="Forms"
        lede="These run on Google Forms, so your submission stays inside PG1's Google Workspace."
        back={{ href: "/crew", label: "Crew" }}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {crewForms.map((form) => (
            <FormCard key={form.id} form={form} />
          ))}
        </div>
      </Section>
    </>
  );
}
