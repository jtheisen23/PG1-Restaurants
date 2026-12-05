import type { Metadata } from "next";
import { IntranetHeader, SmartLink } from "@/components/intranet";
import { WhoToContactBody } from "@/components/who-to-contact";
import { Card, Section } from "@/components/ui";
import { manageHref } from "@/content/intranet";
import { loadManage, present } from "@/lib/intranet-page";

export const metadata: Metadata = {
  title: "Who to contact",
  robots: { index: false, follow: false },
};

/**
 * The old Management "Who to Contact" page: what has to go through a form,
 * where everything else is emailed, then the same chain of command the crew
 * see.
 */
export default async function ManageWhoToContactPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand, intranet, slug } = await loadManage(params, "/who-to-contact");
  const { formTopics, emailRouting, emergency } = present(intranet.managementContacts);
  const accent = { color: "var(--accent)" };

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Management`}
        title="Who to contact"
        lede="What goes through the website, what goes by email, and who to go to."
        back={{ href: manageHref(slug), label: "Management" }}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="display text-2xl">Submit these through the website</h2>
            <ul className="mt-6 space-y-2.5">
              {formTopics.map((topic) => (
                <li key={topic.text} className="flex gap-3 text-sm leading-relaxed">
                  <span aria-hidden="true" style={accent}>
                    •
                  </span>
                  {topic.href ? (
                    <SmartLink href={topic.href} slug={slug} className="font-medium" style={accent}>
                      {topic.text}
                    </SmartLink>
                  ) : (
                    <span className="muted">{topic.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="display text-2xl">Everything else, by email</h2>
            <ul className="mt-6 space-y-5">
              {emailRouting.map((route) => (
                <li key={route.to}>
                  <p className="text-sm font-semibold break-all">
                    {route.to.includes("@") ? (
                      <a href={`mailto:${route.to}`} style={accent}>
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
            <p className="mt-8 text-sm leading-relaxed font-semibold" style={accent}>
              {emergency}
            </p>
          </Card>
        </div>

        {intranet.crew ? (
          <>
            <h2 className="display mt-16 mb-6 text-2xl">Chain of command</h2>
            <WhoToContactBody chainOfCommand={intranet.crew.chainOfCommand} />
          </>
        ) : null}
      </Section>
    </>
  );
}
