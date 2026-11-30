import type { Metadata } from "next";
import { brands, company, coreValues, lookingFor, referralBonus } from "@/content/site";
import { Button, Card, Container, Eyebrow, Section, SectionHeading } from "@/components/ui";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join a winning team. PG1 Restaurants hires for attitude and coaches for skill across Jersey Mike's, Dave's Hot Chicken and MÓGŪ.",
};

export default function CareersPage() {
  return (
    <>
      <div className="border-b py-16 sm:py-24" style={{ borderColor: "var(--line)" }}>
        <Container>
          <Eyebrow>Careers at PG1</Eyebrow>
          <h1 className="display max-w-3xl text-[clamp(2.25rem,6vw,4.5rem)]">
            Join a winning team.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed muted">
            At PG1, our focus is simple: people and systems. We&rsquo;re building great
            teams and strong systems that help everyone succeed.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/careers/apply">Apply now</Button>
            <Button href="#brands" variant="outline">
              Choose a brand
            </Button>
          </div>
        </Container>
      </div>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Who we hire"
              title="We are looking for team players who:"
            />
            <ul className="mt-8 space-y-3">
              {lookingFor.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed">
                  <span aria-hidden="true" style={{ color: "var(--accent)" }}>
                    ✓
                  </span>
                  <span className="muted">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base font-semibold">
              If this describes you, apply below.
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
                Refer a friend
              </h3>
              <p className="display mt-4 text-5xl" style={{ color: "var(--accent)" }}>
                {referralBonus.amount}
              </p>
              <p className="mt-3 text-sm leading-relaxed muted">{referralBonus.terms}</p>
            </Card>

            <Card>
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
                Questions about applying?
              </h3>
              <p className="mt-4 text-sm leading-relaxed muted">
                Reach our hiring team directly.
              </p>
              <div className="mt-4 space-y-1.5 text-sm font-semibold">
                <p>
                  <a href={`tel:${company.phoneHref}`} style={{ color: "var(--accent)" }}>
                    {company.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${company.hrEmail}`} style={{ color: "var(--accent)" }}>
                    {company.hrEmail}
                  </a>
                </p>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      <Section sunk id="brands">
        <SectionHeading
          eyebrow="Where you could work"
          title="Pick the room that fits you."
          lede="One application, whichever brand you want to work for. Tell us where you'd like to be and the right hiring team picks it up."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {brands.map((brand) => (
            <Card key={brand.slug} className="flex flex-col">
              <div className="mb-5 flex h-14 items-center">
                <Logo
                  asset={brand.logo}
                  alt={`${brand.name} logo`}
                  className="max-h-14 w-auto max-w-[150px] object-contain"
                />
              </div>
              <h3 className="display text-2xl">{brand.displayName}</h3>
              <p className="mt-2 text-sm font-medium" style={{ color: "var(--accent)" }}>
                {brand.kind}
              </p>
              <p className="mt-4 flex-1 text-sm leading-relaxed muted">{brand.blurb}</p>
              <div className="mt-7">
                <Button href={brand.careersUrl} variant="outline" className="w-full">
                  Apply to {brand.displayName}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="How we operate"
          title="The values you'll be held to — and held up by."
          align="center"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value) => (
            <div key={value.title}>
              <h3 className="text-base font-semibold">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed muted">{value.body}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
