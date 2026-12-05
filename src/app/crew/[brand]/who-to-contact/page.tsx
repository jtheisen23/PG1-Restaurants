import type { Metadata } from "next";
import { IntranetHeader } from "@/components/intranet";
import { WhoToContactBody } from "@/components/who-to-contact";
import { Section } from "@/components/ui";
import { brandsWithIntranet, crewHref } from "@/content/intranet";
import { loadCrew } from "@/lib/intranet-page";

export const metadata: Metadata = {
  title: "Who to contact",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return brandsWithIntranet.map((b) => ({ brand: b.slug }));
}

export default async function WhoToContactPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand, intranet, slug } = await loadCrew(params);

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Crew`}
        title="Who to contact"
        lede={intranet.chainOfCommand.intro}
        back={{ href: crewHref(slug), label: "Crew" }}
      />
      <Section>
        <WhoToContactBody chainOfCommand={intranet.chainOfCommand} />
      </Section>
    </>
  );
}
