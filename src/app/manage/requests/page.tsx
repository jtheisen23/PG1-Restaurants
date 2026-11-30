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
  title: "Requests",
  robots: { index: false, follow: false },
};

export default function RequestsPage() {
  const manageForms = forms.filter((f) => f.audience === "manage");

  return (
    <>
      <IntranetHeader
        eyebrow="Management"
        title="Requests"
        lede="These run on Google Forms, so responses land in Sheets with an audit trail."
        back={{ href: "/manage", label: "Management" }}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {manageForms.map((form) => (
            <FormCard key={form.id} form={form} />
          ))}
        </div>
      </Section>
    </>
  );
}
