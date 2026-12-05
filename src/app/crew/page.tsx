import type { Metadata } from "next";
import { auth } from "@/auth";
import { BrandPicker, IntranetHeader } from "@/components/intranet";
import { SignOutButton } from "@/components/sign-out-button";
import { Section } from "@/components/ui";
import { brandsWithIntranet, brandsWithoutIntranet, crewHref } from "@/content/intranet";

export const metadata: Metadata = {
  title: "Crew",
  robots: { index: false, follow: false },
};

/** Each brand has its own crew area, because their forms and processes differ. */
export default async function CrewPickerPage() {
  const session = await auth();
  const firstName = session?.user?.name?.split(" ")[0];

  return (
    <>
      <IntranetHeader
        eyebrow="Crew"
        title={firstName ? `Hi, ${firstName}.` : "Crew"}
        lede="Which restaurant do you work at? Each brand has its own new hire info, contacts and forms."
      />

      <Section>
        <BrandPicker
          brands={brandsWithIntranet}
          hrefFor={(slug) => crewHref(slug)}
          action="Crew area"
          missing={brandsWithoutIntranet}
        />

        <div
          className="mt-12 flex items-center justify-between gap-4 border-t pt-6"
          style={{ borderColor: "var(--line)" }}
        >
          <p className="text-sm muted">Signed in as {session?.user?.email}</p>
          <SignOutButton />
        </div>
      </Section>
    </>
  );
}
