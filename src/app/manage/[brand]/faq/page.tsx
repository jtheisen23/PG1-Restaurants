import type { Metadata } from "next";
import { IntranetHeader, SmartLink } from "@/components/intranet";
import { Section } from "@/components/ui";
import { manageHref } from "@/content/intranet";
import { loadManage, present } from "@/lib/intranet-page";

export const metadata: Metadata = {
  title: "FAQ",
  robots: { index: false, follow: false },
};

export default async function FaqPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand, intranet, slug } = await loadManage(params, "/faq");
  const faq = present(intranet.faq);

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Management`}
        title="Frequently asked questions"
        lede="Not here? Email mason@pg1restaurants.com, and Mason will point you to the right person."
        back={{ href: manageHref(slug), label: "Management" }}
      />

      <Section>
        <div className="max-w-3xl space-y-14">
          {faq.map((category) => (
            <section key={category.title}>
              <h2 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
                {category.title}
              </h2>
              <div
                className="mt-4 divide-y overflow-hidden rounded-2xl border"
                style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-elev)" }}
              >
                {category.items.map((item) => (
                  <details
                    key={item.q}
                    className="group p-5 sm:p-6"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold">
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-xl leading-none transition-transform group-open:rotate-45"
                        style={{ color: "var(--accent)" }}
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed muted">{item.a}</p>
                    {item.links?.length ? (
                      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
                        {item.links.map((link) => (
                          <li key={link.href}>
                            <SmartLink
                              href={link.href}
                              slug={slug}
                              className="text-sm font-semibold break-all"
                              style={{ color: "var(--accent)" }}
                            >
                              {link.label}
                            </SmartLink>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
