import Link from "next/link";
import type { Metadata } from "next";
import { brandCountWord, brands } from "@/content/site";
import { Button, Card, Container, Section, SectionHeading } from "@/components/ui";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Our Brands",
  description:
    "Jersey Mike's Subs, Dave's Hot Chicken and MÓGŪ Modern Chinese Kitchen — the brands operated by PG1 Restaurants.",
};

export default function BrandsPage() {
  return (
    <>
      <div className="border-b py-16 sm:py-20" style={{ borderColor: "var(--line)" }}>
        <Container>
          <SectionHeading
            eyebrow="Our brands"
            title={`${brandCountWord} concepts, one standard.`}
            lede="We grow deliberately. Each brand earns its place by fitting the way we operate and the people we develop."
          />
        </Container>
      </div>

      <Section>
        <div className="space-y-6">
          {brands.map((brand) => (
            <Card key={brand.slug}>
              <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
                <div>
                  <div className="flex h-16 items-center">
                    <Logo
                      asset={brand.logo}
                      alt={`${brand.name} logo`}
                      className="max-h-16 w-auto max-w-[190px] object-contain"
                    />
                  </div>
                  <span className="mt-5 block text-xs font-semibold tracking-[0.14em] uppercase muted">
                    Since {brand.since}
                  </span>
                  <h2 className="display mt-3 text-3xl sm:text-4xl">{brand.name}</h2>
                  <p className="mt-2 text-sm font-medium" style={{ color: "var(--accent)" }}>
                    {brand.kind}
                  </p>
                </div>

                <div>
                  <div className="space-y-4 text-base leading-relaxed muted">
                    {brand.description.map((p) => (
                      <p key={p.slice(0, 40)}>{p}</p>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Button href={`/brands/${brand.slug}`} variant="outline">
                      Brand details
                    </Button>
                    {brand.orderUrl ? (
                      <Button href={brand.orderUrl}>Order now</Button>
                    ) : null}
                    <Link
                      href={brand.careersUrl}
                      className="text-sm font-semibold hover:opacity-70"
                      style={{ color: "var(--accent)" }}
                    >
                      Careers →
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
