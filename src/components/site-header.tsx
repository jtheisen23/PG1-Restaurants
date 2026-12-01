"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, pg1Logo } from "@/content/site";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { Container } from "./ui";

/** Gated areas: Crew signs in with Google, Management uses a shared password. */
const staffNav = [
  { href: "/crew", label: "Crew" },
  { href: "/manage", label: "Management" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--line)",
        backgroundColor: "color-mix(in srgb, var(--bg) 88%, transparent)",
      }}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-20">
          <Link href="/" className="flex items-center">
            <Logo
              asset={pg1Logo}
              alt="PG1 Restaurants"
              priority
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="rounded-full px-4 py-2 text-sm font-medium transition-colors hover:opacity-70"
                  style={{ color: active ? "var(--accent)" : "var(--fg)" }}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Staff doors. Separated and quieter than the public nav above —
                they lead to gated areas, not part of the visitor journey. */}
            <span
              aria-hidden="true"
              className="mx-2 h-4 w-px"
              style={{ backgroundColor: "var(--line)" }}
            />
            {staffNav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="rounded-full px-4 py-2 text-sm font-medium transition-colors hover:opacity-70"
                  style={{ color: active ? "var(--accent)" : "var(--fg-muted)" }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/careers/apply"
              className="hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 sm:inline-flex"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
            >
              Apply Now
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label="Toggle navigation menu"
              className="inline-flex size-10 items-center justify-center rounded-full border lg:hidden"
              style={{ borderColor: "var(--line)", color: "var(--fg)" }}
            >
              <span aria-hidden="true">{open ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>
      </Container>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t lg:hidden"
          style={{ borderColor: "var(--line)", backgroundColor: "var(--bg)" }}
        >
          <Container>
            <nav className="flex flex-col py-4" aria-label="Mobile">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-3 text-base font-medium"
                >
                  {item.label}
                </Link>
              ))}
              {staffNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="mt-1 rounded-lg px-2 py-3 text-base font-medium"
                  style={{ color: "var(--fg-muted)" }}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/careers/apply"
                onClick={() => setOpen(false)}
                className="mt-3 rounded-full px-5 py-3 text-center text-sm font-semibold"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
              >
                Apply Now
              </Link>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
