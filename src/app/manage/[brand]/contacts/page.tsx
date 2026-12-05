import type { Metadata } from "next";
import { IntranetHeader } from "@/components/intranet";
import { Card, Section } from "@/components/ui";
import { manageHref } from "@/content/intranet";
import { loadManage, present } from "@/lib/intranet-page";
import { StoreDirectory } from "./store-directory";

export const metadata: Metadata = {
  title: "Contacts",
  robots: { index: false, follow: false },
};

export default async function ContactsPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand, intranet, slug } = await loadManage(params, "/contacts");
  const stores = present(intranet.stores);
  const vendors = intranet.vendors ?? [];
  const emailRouting = intranet.managementContacts?.emailRouting ?? [];

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Management`}
        title="Contacts"
        lede={`${stores.length} stores, plus third-party and vendor support.`}
        back={{ href: manageHref(slug), label: "Management" }}
      />

      <Section>
        <StoreDirectory stores={stores} />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Card className="scroll-mt-24" id="vendors">
            <h2 className="display text-2xl">Third party & vendors</h2>
            <ul className="mt-6 space-y-4">
              {vendors.map((v) => (
                <li key={v.name}>
                  <p className="text-sm font-semibold">{v.name}</p>
                  <p className="mt-0.5 flex flex-wrap gap-x-4 text-sm">
                    {v.phone ? (
                      <a
                        href={`tel:${v.phone.replace(/\D/g, "")}`}
                        style={{ color: "var(--accent)" }}
                      >
                        {v.phone}
                      </a>
                    ) : null}
                    {v.email ? (
                      <a
                        href={`mailto:${v.email}`}
                        className="break-all"
                        style={{ color: "var(--accent)" }}
                      >
                        {v.email}
                      </a>
                    ) : null}
                  </p>
                  {v.note ? <p className="text-xs muted">{v.note}</p> : null}
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="display text-2xl">Where to send things</h2>
            <p className="mt-3 text-sm leading-relaxed muted">
              Anything without a form goes to one of these.
            </p>
            <ul className="mt-6 space-y-5">
              {emailRouting.map((route) => (
                <li key={route.to}>
                  <p className="text-sm font-semibold break-all">
                    {route.to.includes("@") ? (
                      <a href={`mailto:${route.to}`} style={{ color: "var(--accent)" }}>
                        {route.to}
                      </a>
                    ) : (
                      route.to
                    )}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {route.items.map((item) => (
                      <li key={item} className="text-sm leading-relaxed muted">
                        — {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>
    </>
  );
}
