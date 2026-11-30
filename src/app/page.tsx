import Link from "next/link";
import {
  brands,
  company,
  coreValues,
  hqAddressLines,
  story,
} from "@/content/site";
import { Button, Card, Container, Eyebrow, Section, SectionHeading } from "@/components/ui";

const accentVar: Record<string, string> = {
  "brand-jm": "var(--color-brand-jm)",
  "brand-dhc": "var(--color-brand-dhc)",
  "brand-mogu": "var(--color-brand-mogu)",
};

function Hero() {
  return (
    <div className="relative overflow-hidden border-b" style={{ borderColor: "var(--line)" }}>
      <div
        aria-hidden="true"
        className="grain-layer pointer-events-none absolute inset-0"
      />
      <Container className="relative">
        <div className="py-20 sm:py-28 lg:py-36">
          <Eyebrow>Charlottesville, Virginia · Since {company.founded}</Eyebrow>
          <h1 className="display max-w-3xl text-[clamp(2.5rem,7vw,5rem)]">
            We build exceptional brands by developing exceptional people.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed muted sm:text-xl">
            A multi-concept restaurant group operating {brands.length} brands — and
            mentoring the next generation of restaurant leaders.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="/careers">Join the team</Button>
            <Button href="/brands" variant="outline">
              Our brands
            </Button>
          </div>

          <dl className="mt-16 grid max-w-2xl grid-cols-2 gap-8 sm:grid-cols-3">
            {[
              { k: brands.length, v: "Restaurant brands" },
              { k: company.founders, v: "Founders" },
              { k: company.operatingPartners, v: "Operating partners" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="display text-4xl sm:text-5xl" style={{ color: "var(--accent)" }}>
                  {s.k}
                </dt>
                <dd className="mt-1 text-sm muted">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </div>
  );
}

function Brands() {
  return (
    <Section id="brands">
      <SectionHeading
        eyebrow="Our brands"
        title="Three concepts, one standard."
        lede="Different food, different rooms, different energy. The same commitment to execution and to the people who deliver it."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {brands.map((brand) => (
          <Card key={brand.slug} className="flex flex-col">
            <div className="flex items-center justify-between gap-3">
              <span
                className="inline-block size-3 rounded-full"
                style={{ backgroundColor: accentVar[brand.accent] }}
                aria-hidden="true"
              />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase muted">
                Since {brand.since}
              </span>
            </div>

            <h3 className="display mt-6 text-2xl sm:text-3xl">{brand.displayName}</h3>
            <p className="mt-1 text-sm font-medium" style={{ color: "var(--accent)" }}>
              {brand.kind}
            </p>
            <p className="mt-4 flex-1 text-sm leading-relaxed muted">{brand.blurb}</p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
              <Link href={`/brands/${brand.slug}`} style={{ color: "var(--fg)" }}>
                Learn more →
              </Link>
              {brand.orderUrl ? (
                <a
                  href={brand.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--accent)" }}
                >
                  Order now
                </a>
              ) : null}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Story() {
  return (
    <Section sunk>
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="display text-3xl sm:text-4xl lg:text-5xl">{story.heading}</h2>
        </div>
        <div className="space-y-5 text-base leading-relaxed sm:text-lg">
          {story.body.map((p) => (
            <p key={p.slice(0, 40)} className="muted">
              {p}
            </p>
          ))}
          <p>
            <Link
              href="/leadership"
              className="font-semibold"
              style={{ color: "var(--accent)" }}
            >
              Meet our leaders →
            </Link>
          </p>
        </div>
      </div>
    </Section>
  );
}

function Values() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Core values"
        title="What we actually hold each other to."
        align="center"
      />
      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-3"
        style={{ borderColor: "var(--line)", backgroundColor: "var(--line)" }}
      >
        {coreValues.map((value, i) => (
          <div
            key={value.title}
            className="p-7 sm:p-8"
            style={{ backgroundColor: "var(--bg-elev)" }}
          >
            <span
              className="display text-2xl"
              style={{ color: "var(--accent)" }}
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-lg font-semibold">{value.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed muted">{value.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function CareersCta() {
  return (
    <Section sunk>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>Careers</Eyebrow>
          <h2 className="display text-3xl sm:text-4xl lg:text-5xl">
            Join a winning team.
          </h2>
          <p className="mt-5 text-lg leading-relaxed muted">
            We hire for attitude and coach for skill. Most of our operators started
            behind the counter — and our job is to get the next group there too.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/careers/apply">Apply now</Button>
            <Button href="/careers" variant="outline">
              Why PG1
            </Button>
          </div>
        </div>

        <Card>
          <h3 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
            Visit or contact us
          </h3>
          <address className="mt-5 text-lg leading-relaxed not-italic">
            {hqAddressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <div className="mt-6 space-y-2 text-sm">
            <p>
              <a
                href={`mailto:${company.email}`}
                className="font-semibold hover:opacity-70"
                style={{ color: "var(--accent)" }}
              >
                {company.email}
              </a>
            </p>
            <p>
              <a href={`tel:${company.phoneHref}`} className="muted hover:opacity-70">
                {company.phone}
              </a>
            </p>
          </div>
        </Card>
      </div>
    </Section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Brands />
      <Story />
      <Values />
      <CareersCta />
    </>
  );
}
