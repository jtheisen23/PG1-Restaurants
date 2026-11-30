import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { brandBySlug, brands } from "@/content/site";
import { Button, Card, Container, Eyebrow, Section } from "@/components/ui";
import { Logo } from "@/components/logo";
import { Avatar } from "@/components/avatar";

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
};

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = brandBySlug(slug);
  if (!brand) notFound();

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
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <div className="space-y-5 text-lg leading-relaxed muted">
            {brand.description.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>

          {brand.team?.length ? (
            <Card>
              <h2 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
                Brand leadership
              </h2>
              <ul className="mt-6 space-y-5">
                {brand.team.map((person) => (
                  <li key={person.name} className="flex items-center gap-4">
                    <Avatar name={person.name} size={52} />
                    <span>
                      <span className="block font-semibold">{person.name}</span>
                      <span className="block text-sm muted">{person.title}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
        </div>
      </Section>
    </>
  );
}
