import type { Metadata } from "next";
import { IntranetHeader } from "@/components/intranet";
import { Card, Section } from "@/components/ui";
import { brandsWithIntranet, crewHref } from "@/content/intranet";
import { loadCrew } from "@/lib/intranet-page";

export const metadata: Metadata = {
  title: "New hire info",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return brandsWithIntranet.map((b) => ({ brand: b.slug }));
}

const linkStyle = { color: "var(--accent)" };

export default async function NewHirePage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand, intranet, slug } = await loadCrew(params);
  const { newHire } = intranet;

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Crew`}
        title="New hire info"
        lede="What to know before your first shift."
        back={{ href: crewHref(slug), label: "Crew" }}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <div id="uniform" className="scroll-mt-24">
            <Card>
              <h2 className="display text-2xl">Uniform</h2>
              <p className="mt-4 text-sm leading-relaxed muted">
                <strong style={{ color: "var(--fg)" }}>Provided for you:</strong>{" "}
                {newHire.uniform.provided}
              </p>
              <p className="mt-2 text-sm leading-relaxed muted">
                <strong style={{ color: "var(--fg)" }}>Bring your own:</strong>{" "}
                {newHire.uniform.bringYourOwn}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                {newHire.uniform.buy.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium"
                      style={linkStyle}
                    >
                      {item.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
              <ol className="mt-6 space-y-2 text-sm leading-relaxed muted">
                {newHire.uniform.rules.map((rule, i) => (
                  <li key={rule} className="flex gap-3">
                    <span style={linkStyle}>{i + 1}.</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-xs leading-relaxed muted">{newHire.uniform.note}</p>
              <a
                href={newHire.uniform.guideline.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold"
                style={linkStyle}
              >
                {newHire.uniform.guideline.label} ↗
              </a>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <h2 className="display text-2xl">Pay stubs</h2>
              <p className="mt-4 text-sm leading-relaxed muted">{newHire.payroll.body}</p>
              <a
                href={newHire.payroll.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
              >
                Open {newHire.payroll.provider} ↗
              </a>
              <p className="mt-6 text-sm leading-relaxed muted">{newHire.benefits.body}</p>
              <a
                href={newHire.benefits.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold"
                style={linkStyle}
              >
                Benefits PowerPoint ↗
              </a>
            </Card>

            <div id="apps" className="scroll-mt-24">
              <Card>
                <h2 className="display text-2xl">Apps you&rsquo;ll need</h2>
                <p className="mt-3 text-sm leading-relaxed muted">
                  Download these on your phone before you begin.
                </p>
                <ul className="mt-4 space-y-3">
                  {newHire.apps.map((app) => (
                    <li key={app.name}>
                      <a
                        href={app.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold"
                        style={linkStyle}
                      >
                        {app.name} ↗
                      </a>
                      <p className="text-sm muted">{app.purpose}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <Card>
              <h2 className="display text-2xl">Menu test</h2>
              <p className="mt-4 text-sm leading-relaxed muted">
                Study the menu before your test.
              </p>
              <a
                href={newHire.menuTest}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold"
                style={linkStyle}
              >
                Open the Quizlet deck ↗
              </a>
            </Card>
          </div>
        </div>

        <div id="underage" className="mt-6 scroll-mt-24">
          <Card>
            <h2 className="display text-2xl">Under 18?</h2>
            <p className="mt-3 text-sm leading-relaxed muted">
              You must complete your state&rsquo;s paperwork before your first shift.
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {newHire.underage.map((item) => (
                <div key={item.state}>
                  <p className="text-sm font-semibold">{item.state}</p>
                  <p className="mt-1 text-sm leading-relaxed muted">{item.body}</p>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-semibold break-all"
                    style={linkStyle}
                  >
                    Open ↗
                  </a>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card className="mt-6">
          <h2 className="display text-2xl">Most importantly</h2>
          <ol className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {newHire.expectations.map((item, i) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed">
                <span style={linkStyle}>{i + 1}.</span>
                <span className="muted">{item}</span>
              </li>
            ))}
          </ol>
        </Card>
      </Section>
    </>
  );
}
