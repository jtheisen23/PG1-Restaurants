import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Brand } from "@/content/site";
import { isExternal, resolveHref, type IntranetForm } from "@/content/intranet";
import { Logo } from "./logo";
import { Card, Container } from "./ui";

export function IntranetHeader({
  eyebrow,
  title,
  lede,
  back,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  back?: { href: string; label: string };
}) {
  return (
    <div className="border-b py-12 sm:py-16" style={{ borderColor: "var(--line)" }}>
      <Container>
        {back ? (
          <Link
            href={back.href}
            className="mb-6 inline-block text-sm font-medium hover:opacity-70"
            style={{ color: "var(--accent)" }}
          >
            ← {back.label}
          </Link>
        ) : null}
        <p className="mb-3 text-xs font-semibold tracking-[0.18em] uppercase muted">
          {eyebrow}
        </p>
        <h1 className="display text-[clamp(2rem,5vw,3.5rem)]">{title}</h1>
        {lede ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed muted">{lede}</p>
        ) : null}
      </Container>
    </div>
  );
}

export function TileGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

export function Tile({
  href,
  title,
  body,
  external,
}: {
  href: string;
  title: string;
  body: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <h3 className="text-lg font-semibold">
        {title}
        {external ? (
          <span aria-hidden="true" className="ml-1.5 text-sm">
            ↗
          </span>
        ) : null}
      </h3>
      <p className="mt-2 text-sm leading-relaxed muted">{body}</p>
    </>
  );

  const className =
    "block rounded-2xl border p-6 transition-opacity hover:opacity-80";
  const style = { backgroundColor: "var(--bg-elev)", borderColor: "var(--line)" };

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style}>
      {inner}
    </Link>
  );
}

/**
 * Renders a Google Form link, or an honest "not set up yet" notice.
 * Server component — reads the env var directly, never ships URLs to the client
 * for forms that aren't configured.
 */
export function FormCard({ form, hrEmail }: { form: IntranetForm; hrEmail: string }) {
  const url = process.env[form.env];

  return (
    // The id is a link target: the glossary, FAQ and Who to Contact page all
    // point at individual forms.
    <div id={form.id} className="flex scroll-mt-24">
    <Card className="flex w-full flex-col">
      <h3 className="text-lg font-semibold">{form.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed muted">{form.description}</p>

      {form.link ? (
        <a
          href={form.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 text-sm font-semibold"
          style={{ color: "var(--accent)" }}
        >
          {form.link.label} ↗
        </a>
      ) : null}

      {form.sensitive ? (
        <p className="mt-4 text-xs leading-relaxed" style={{ color: "var(--accent)" }}>
          {form.sensitive} Only submit it on a device you trust.
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
          >
            Open form ↗
          </a>
        ) : (
          <p className="text-sm leading-relaxed muted">
            Not set up yet. Contact{" "}
            <a
              href={`mailto:${hrEmail}`}
              className="font-semibold"
              style={{ color: "var(--accent)" }}
            >
              {hrEmail}
            </a>{" "}
            and they&rsquo;ll handle it directly.
          </p>
        )}

        {form.fallbackUrl ? (
          <a
            href={form.fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-semibold"
            style={{ borderColor: "var(--line)", color: "var(--fg)" }}
          >
            Do it in Paychex ↗
          </a>
        ) : null}
      </div>
    </Card>
    </div>
  );
}

/**
 * One link for every kind of destination intranet content uses: another
 * intranet page (`@manage/hr#new-hire`), a site page, an external site (new
 * tab), or a tel:/mailto: link.
 */
export function SmartLink({
  href,
  slug,
  children,
  className,
  style,
}: {
  href: string;
  slug: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const resolved = resolveHref(href, slug);
  if (resolved.startsWith("/")) {
    return (
      <Link href={resolved} className={className} style={style}>
        {children}
      </Link>
    );
  }
  const external = isExternal(resolved);
  return (
    <a
      href={resolved}
      className={className}
      style={style}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external ? (
        <span aria-hidden="true" className="ml-1 text-xs">
          ↗
        </span>
      ) : null}
    </a>
  );
}

/** The /crew and /manage landing pages: one card per brand with an area. */
export function BrandPicker({
  brands,
  hrefFor,
  action,
  missing,
}: {
  brands: Brand[];
  hrefFor: (slug: string) => string;
  action: string;
  missing: Brand[];
}) {
  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2">
        {brands.map((brand) => (
          <li key={brand.slug}>
            <Link
              href={hrefFor(brand.slug)}
              className="flex h-full flex-col rounded-2xl border p-6 transition-opacity hover:opacity-80 sm:p-8"
              style={{ backgroundColor: "var(--bg-elev)", borderColor: "var(--line)" }}
            >
              <div className="flex h-16 items-center">
                <Logo
                  asset={brand.logo}
                  alt=""
                  className="max-h-16 w-auto max-w-[200px] object-contain"
                />
              </div>
              <p className="mt-6 text-xl font-semibold">{brand.displayName}</p>
              <p className="mt-1 text-sm font-semibold" style={{ color: "var(--accent)" }}>
                {action} →
              </p>
            </Link>
          </li>
        ))}
      </ul>
      {missing.length ? (
        <p className="mt-8 text-sm leading-relaxed muted">
          {listFormat(missing.map((b) => b.displayName))}{" "}
          {missing.length === 1 ? "doesn’t" : "don’t"} have an area here yet.
        </p>
      ) : null}
    </>
  );
}

function listFormat(items: string[]): string {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
