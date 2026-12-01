import Link from "next/link";
import { brands, company, hqAddressLines, nav, pg1Logo } from "@/content/site";
import { Logo } from "./logo";
import { Container } from "./ui";

export function SiteFooter() {
  return (
    <footer
      className="border-t py-14"
      style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-sunk)" }}
    >
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo asset={pg1Logo} alt="PG1 Restaurants" className="h-10 w-auto" />
            <p className="mt-3 max-w-xs text-sm leading-relaxed muted">
              {company.tagline}
            </p>
          </div>

          <div>
            <h2
              className="text-xs font-bold tracking-[0.18em] uppercase"
              style={{ color: "var(--fg)" }}
            >
              Headquarters
            </h2>
            <address className="mt-4 text-sm leading-relaxed not-italic muted">
              {hqAddressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={`mailto:${company.email}`}
              className="mt-3 inline-block text-sm font-medium hover:opacity-70"
              style={{ color: "var(--accent)" }}
            >
              {company.email}
            </a>
          </div>

          <div>
            <h2
              className="text-xs font-bold tracking-[0.18em] uppercase"
              style={{ color: "var(--fg)" }}
            >
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="muted hover:opacity-70">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2
              className="text-xs font-bold tracking-[0.18em] uppercase"
              style={{ color: "var(--fg)" }}
            >
              Order
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {brands
                .filter((b) => b.orderUrl)
                .map((b) => (
                  <li key={b.slug}>
                    <a
                      href={b.orderUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="muted hover:opacity-70"
                    >
                      {b.displayName}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col gap-3 border-t pt-6 text-xs muted sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: "var(--line)" }}
        >
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <p>
              PG1 Restaurants is an independent franchisee and operator. Brand
              names are the property of their respective owners.
            </p>
            <span className="flex flex-wrap items-center gap-4 whitespace-nowrap">
              <Link href="/crew" className="font-medium hover:opacity-70">
                Crew sign in
              </Link>
              <Link href="/manage" className="font-medium hover:opacity-70">
                Management
              </Link>
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
