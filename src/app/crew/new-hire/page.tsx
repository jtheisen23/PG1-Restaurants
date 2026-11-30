import type { Metadata } from "next";
import { IntranetHeader } from "@/components/intranet";
import { Card, Section } from "@/components/ui";
import { newHire } from "@/content/intranet";

export const metadata: Metadata = {
  title: "New hire info",
  robots: { index: false, follow: false },
};

export default function NewHirePage() {
  return (
    <>
      <IntranetHeader
        eyebrow="Crew"
        title="New hire info"
        lede="What to know before your first shift."
        back={{ href: "/crew", label: "Crew" }}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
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
            <ol className="mt-5 space-y-2 text-sm leading-relaxed muted">
              {newHire.uniform.rules.map((rule, i) => (
                <li key={rule} className="flex gap-3">
                  <span style={{ color: "var(--accent)" }}>{i + 1}.</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-xs leading-relaxed muted">{newHire.uniform.note}</p>
          </Card>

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
            </Card>

            <Card>
              <h2 className="display text-2xl">Apps you&rsquo;ll need</h2>
              <ul className="mt-4 space-y-3">
                {newHire.apps.map((app) => (
                  <li key={app.name}>
                    <p className="text-sm font-semibold">{app.name}</p>
                    <p className="text-sm muted">{app.purpose}</p>
                  </li>
                ))}
              </ul>
            </Card>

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
                style={{ color: "var(--accent)" }}
              >
                Open the Quizlet deck ↗
              </a>
            </Card>
          </div>
        </div>

        <Card className="mt-6">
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
                  style={{ color: "var(--accent)" }}
                >
                  Open ↗
                </a>
              </div>
            ))}
          </div>
        </Card>

        <Card className="mt-6">
          <h2 className="display text-2xl">Most importantly</h2>
          <ol className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {newHire.expectations.map((item, i) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed">
                <span style={{ color: "var(--accent)" }}>{i + 1}.</span>
                <span className="muted">{item}</span>
              </li>
            ))}
          </ol>
        </Card>
      </Section>
    </>
  );
}
