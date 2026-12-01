import type { Metadata } from "next";
import { IntranetHeader } from "@/components/intranet";
import { WhoToContactBody } from "@/components/who-to-contact";
import { Section } from "@/components/ui";
import { chainOfCommand } from "@/content/intranet";

export const metadata: Metadata = {
  title: "Who to contact",
  robots: { index: false, follow: false },
};

export default function WhoToContactPage() {
  return (
    <>
      <IntranetHeader
        eyebrow="Crew"
        title="Who to contact"
        lede={chainOfCommand.intro}
        back={{ href: "/crew", label: "Crew" }}
      />
      <Section>
        <WhoToContactBody />
      </Section>
    </>
  );
}
