import Link from "next/link";
import type { ReactNode } from "react";
import type { IntranetForm } from "@/content/intranet";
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
export function FormCard({ form }: { form: IntranetForm }) {
  const url = process.env[form.env];

  return (
    <Card className="flex flex-col">
      <h3 className="text-lg font-semibold">{form.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed muted">{form.description}</p>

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
              href="mailto:hr@pg1restaurants.com"
              className="font-semibold"
              style={{ color: "var(--accent)" }}
            >
              hr@pg1restaurants.com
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
  );
}
