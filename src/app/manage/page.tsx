import type { Metadata } from "next";
import { BrandPicker, IntranetHeader } from "@/components/intranet";
import { Section } from "@/components/ui";
import { brandsWithIntranet, brandsWithoutIntranet, manageHref } from "@/content/intranet";

export const metadata: Metadata = {
  title: "Management",
  robots: { index: false, follow: false },
};

/**
 * Each brand has its own Management area and its own password. This page
 * holds nothing protected — it only says which areas exist.
 */
export default function ManagePickerPage() {
  return (
    <>
      <IntranetHeader
        eyebrow="PG1 Restaurants"
        title="Management"
        lede="Choose your brand. Each one has its own HR Center, requests and password."
      />
      <Section>
        <BrandPicker
          brands={brandsWithIntranet}
          hrefFor={(slug) => manageHref(slug)}
          action="Management"
          missing={brandsWithoutIntranet}
        />
      </Section>
    </>
  );
}
