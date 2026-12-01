import Image from "next/image";
import Link from "next/link";
import {
  brandCountWord,
  brands,
  company,
  coreValues,
  hqAddressLines,
  story,
} from "@/content/site";
import { Button, Card, Container, Eyebrow, Section, SectionHeading } from "@/components/ui";
import { Logo } from "@/components/logo";

function Hero() {
  return (
    <div className="relative overflow-hidden border-b" style={{ borderColor: "var(--line)" }}>
      <div aria-hidden="true" className="grain-layer pointer-events-none absolute inset-0" />
      <Container className="relative">
        <div className="grid items-start gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-28">
          <div>
            <Eyebrow>Charlottesville, Virginia · Since {company.founded}</Eyebrow>
            <h1 className="display text-[clamp(2.5rem,6vw,4.5rem)]">
              We build exceptional brands by developing exceptional people.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed muted">
              A multi-concept restaurant group operating {brands.length} brands — and
              mentoring the next generation of restaurant leaders.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/careers">Join the team</Button>
              <Button href="/brands" variant="outline">
                Our brands
              </Button>
            </div>
          </div>

          {/* The portfolio itself, rather than empty space. Each mark links
              through to its brand page. */}
          <div className="lg:pt-10">
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
              The brands we operate
            </h2>
            <ul className="mt-5">
              {brands.map((brand) => (
                <li key={brand.slug}>
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="flex items-center gap-5 border-t py-5 transition-opacity hover:opacity-70"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <span className="flex h-11 w-20 shrink-0 items-center">
                      <Logo
                        asset={brand.logo}
                        alt={`${brand.name} logo`}
                        className="max-h-11 w-auto max-w-20 object-contain"
                      />
                    </span>
                    {/* Name and year only — the kind line belongs to the brand
                        cards further down, and repeating it read as duplication. */}
                    <span className="min-w-0 flex-1 font-semibold">
                      {brand.displayName}
                    </span>
                    <span className="shrink-0 text-xs font-semibold tracking-[0.14em] uppercase muted">
                      {brand.since}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl
          className="mx-auto grid max-w-3xl grid-cols-2 gap-8 border-t py-10 sm:grid-cols-3 lg:py-12"
          style={{ borderColor: "var(--line)" }}
        >
          {[
            { k: brands.length, v: "Brands" },
            { k: company.restaurants, v: "Restaurants" },
            { k: company.employees, v: "Employees" },
          ].map((s) => (
            <div key={s.v} className="text-center">
              <dt className="display text-4xl sm:text-5xl" style={{ color: "var(--accent)" }}>
                {s.k}
              </dt>
              <dd className="mt-1 text-sm muted">{s.v}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}

function Wins() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Our people"
        title="We measure success through our team’s accomplishments."
      />
      <figure className="mt-10">
        <div
          className="overflow-hidden rounded-2xl border"
          style={{ borderColor: "var(--line)", backgroundColor: "#ffffff" }}
        >
          <Image
            src="/wins-board.webp"
            alt="A whiteboard listing team milestones: babies welcomed, houses and cars bought, high school graduations, crew who became store operators, and over $100,000 raised for local charities in 2024."
            width={2400}
            height={968}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </figure>
    </Section>
  );
}

function Brands() {
  return (
    <Section id="brands">
      <SectionHeading
        eyebrow="Our brands"
        title={`${brandCountWord} concepts, one standard.`}
        lede="Different food, different rooms, different energy. The same commitment to execution and to the people who deliver it."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {brands.map((brand) => (
          <Card key={brand.slug} className="flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-14 items-center">
                <Logo
                  asset={brand.logo}
                  alt={`${brand.name} logo`}
                  className="max-h-14 w-auto max-w-[150px] object-contain"
                />
              </div>
              <span className="text-xs font-semibold tracking-[0.14em] whitespace-nowrap uppercase muted">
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
        {coreValues.map((value) => (
          <div
            key={value.title}
            className="p-7 sm:p-8"
            style={{ backgroundColor: "var(--bg-elev)" }}
          >
            {/* A mark, not a number. These are six values held at once, not a
                sequence, and 01-06 implied an order that does not exist. */}
            <span
              aria-hidden="true"
              className="block h-0.5 w-8 rounded-full"
              style={{ backgroundColor: "var(--accent)" }}
            />
            <h3 className="mt-5 text-lg font-semibold">{value.title}</h3>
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
      <Wins />
      <Brands />
      <Story />
      <Values />
      <CareersCta />
    </>
  );
}
