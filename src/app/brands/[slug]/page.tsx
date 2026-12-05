import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { brandBySlug, brands } from "@/content/site";
import { Button, Container, Eyebrow, Section, SectionHeading } from "@/components/ui";
import { Logo } from "@/components/logo";
import { Avatar } from "@/components/avatar";
import { Tile } from "@/components/intranet";
import { crewHref, intranetForBrand, manageHref } from "@/content/intranet";

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) return { title: "Brand not found" };
  return { title: brand.name, description: brand.blurb };
}

const accentVar: Record<string, string> = {
  "brand-jm": "var(--color-brand-jm)",
  "brand-dhc": "var(--color-brand-dhc)",
  "brand-mogu": "var(--color-brand-mogu)",
  "brand-haus": "var(--color-brand-haus)",
};

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) notFound();
  const intranet = intranetForBrand(slug)?.intranet;

  return (
    <>
      <div
        className="relative overflow-hidden border-b py-20 sm:py-28"
        style={{ borderColor: "var(--line)" }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1"
          style={{ backgroundColor: accentVar[brand.accent] }}
        />
        <Container>
          <div className="mb-8 flex h-20 items-center sm:h-24">
            <Logo
              asset={brand.logo}
              alt={`${brand.name} logo`}
              priority
              className="max-h-20 w-auto max-w-[260px] object-contain sm:max-h-24"
            />
          </div>
          <Eyebrow>Since {brand.since}</Eyebrow>
          <h1 className="display max-w-3xl text-[clamp(2.25rem,6vw,4.5rem)]">
            {brand.name}
          </h1>
          <p className="mt-5 text-lg font-medium" style={{ color: "var(--accent)" }}>
            {brand.kind}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {brand.orderUrl ? <Button href={brand.orderUrl}>Order now</Button> : null}
            <Button href={brand.careersUrl} variant="outline">
              Work here
            </Button>
          </div>
        </Container>
      </div>

      <Section>
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed muted">
          {brand.description.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
      </Section>

      {brand.team?.length ? (
        <Section sunk>
          <SectionHeading
            eyebrow="Our people"
            title={`${brand.displayName} leadership`}
            lede={`The team running ${brand.name}.`}
          />
          {/* gap-px + per-cell outline draws the dividers, so a part-full last
              row stays blank instead of showing a block of divider colour. */}
          <ul
            className="mt-12 grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-3"
            style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-elev)" }}
          >
            {brand.team.map((person) => (
              <li
                key={person.name}
                className="p-6 outline-1 sm:p-7"
                style={{ backgroundColor: "var(--bg-elev)", outlineColor: "var(--line)" }}
              >
                <Avatar name={person.name} size={76} />
                <p className="mt-4 text-lg font-semibold">{person.name}</p>
                <p className="mt-1 text-sm leading-snug muted">{person.title}</p>
                {person.bio ? (
                  <p className="mt-3 text-sm leading-relaxed muted">{person.bio}</p>
                ) : null}
                {person.email ? (
                  <a
                    href={`mailto:${person.email}`}
                    className="mt-4 inline-block text-sm font-medium break-all hover:opacity-70"
                    style={{ color: "var(--accent)" }}
                  >
                    {person.email}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* The old brand pages carried Crew and Management menus. Each brand's
          area is its own, because their forms and processes differ. */}
      {intranet ? (
        <Section>
          <SectionHeading
            eyebrow="For our team"
            title={intranet.crew ? "Crew & management" : "Management"}
            lede={
              intranet.crew
                ? `New hire info, forms and contacts for the ${brand.displayName} team.`
                : `The forms and requests for the ${brand.displayName} management team.`
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {intranet.crew ? (
              <Tile
                href={crewHref(brand.slug)}
                title="Crew"
                body="New hire info, who to contact, W2 requests, direct deposit changes and the resignation form. Sign in with your PG1 Google account."
              />
            ) : null}
            <Tile
              href={manageHref(brand.slug)}
              title="Management"
              body={`${intranet.home.summary} Asks for the management password.`}
            />
          </div>
        </Section>
      ) : null}
    </>
  );
}
