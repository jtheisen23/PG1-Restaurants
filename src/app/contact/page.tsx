import type { Metadata } from "next";
import { brands, company, hqAddressLines } from "@/content/site";
import { Button, Card, Container, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact PG1 Restaurants — headquarters in Charlottesville, Virginia. Catering, HR, and guest feedback.",
};

const contactRoutes = [
  { label: "General enquiries", email: company.email },
  { label: "Human resources", email: company.hrEmail },
  { label: "Catering & marketing", email: company.cateringEmail },
];

export default function ContactPage() {
  return (
    <>
      <div className="border-b py-16 sm:py-20" style={{ borderColor: "var(--line)" }}>
        <Container>
          <SectionHeading
            eyebrow="Get in touch"
            title="Contact us."
            lede="Our support center is in downtown Charlottesville. Reach the right team directly below."
          />
        </Container>
      </div>

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
              Headquarters
            </h2>
            <address className="mt-5 text-lg leading-relaxed not-italic">
              {hqAddressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-5 text-sm">
              <a
                href={`tel:${company.phoneHref}`}
                className="font-semibold"
                style={{ color: "var(--accent)" }}
              >
                {company.phone}
              </a>
            </p>
          </Card>

          <Card>
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
              Who to email
            </h2>
            <ul className="mt-5 space-y-4">
              {contactRoutes.map((route) => (
                <li key={route.email}>
                  <p className="text-sm muted">{route.label}</p>
                  <a
                    href={`mailto:${route.email}`}
                    className="text-sm font-semibold break-all hover:opacity-70"
                    style={{ color: "var(--accent)" }}
                  >
                    {route.email}
                  </a>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
              Leave a review
            </h2>
            <p className="mt-5 text-sm leading-relaxed muted">
              Guest feedback goes straight to the brand team that can act on it.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm font-semibold">
              {brands
                .filter((b) => b.reviewUrl)
                .map((b) => (
                  <li key={b.slug}>
                    <a
                      href={b.reviewUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--accent)" }}
                    >
                      {b.displayName} →
                    </a>
                  </li>
                ))}
            </ul>
          </Card>
        </div>

        <div className="mt-12">
          <Button href="/leadership" variant="outline">
            Meet our leadership team
          </Button>
        </div>
      </Section>
    </>
  );
}
