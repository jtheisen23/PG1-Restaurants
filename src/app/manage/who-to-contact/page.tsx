import type { Metadata } from "next";
import { IntranetHeader } from "@/components/intranet";
import { WhoToContactBody } from "@/components/who-to-contact";
import { Section } from "@/components/ui";
import { chainOfCommand } from "@/content/intranet";

export const metadata: Metadata = {
  title: "Who to contact",
  robots: { index: false, follow: false },
};

/**
 * The same content as /crew/who-to-contact, behind the management password
 * instead of Google sign-in, so the Management area stands on its own.
 */
export default function ManageWhoToContactPage() {
  return (
    <>
      <IntranetHeader
        eyebrow="Management"
        title="Who to contact"
        lede={chainOfCommand.intro}
        back={{ href: "/manage", label: "Management" }}
      />
      <Section>
        <WhoToContactBody />
      </Section>
    </>
  );
}
