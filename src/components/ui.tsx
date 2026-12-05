import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-xs font-semibold tracking-[0.18em] uppercase muted">
      {children}
    </p>
  );
}

export function Section({
  children,
  className = "",
  sunk = false,
  id,
}: {
  children: ReactNode;
  className?: string;
  sunk?: boolean;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-24 ${className}`}
      style={sunk ? { backgroundColor: "var(--bg-sunk)" } : undefined}
    >
      <Container>{children}</Container>
    </section>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "solid",
  className = "",
  external,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-150";

  const styles: Record<string, string> = {
    solid: "hover:opacity-90",
    outline: "border hover:opacity-80",
    ghost: "hover:opacity-70",
  };

  const inline =
    variant === "solid"
      ? { backgroundColor: "var(--accent)", color: "var(--accent-fg)" }
      : variant === "outline"
        ? { borderColor: "var(--line)", color: "var(--fg)" }
        : { color: "var(--accent)" };

  const isExternal = external ?? /^https?:/.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${styles[variant]} ${className}`}
        style={inline}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`} style={inline}>
      {children}
    </Link>
  );
}

export function Card({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`rounded-2xl border p-6 sm:p-8 ${className}`}
      style={{ backgroundColor: "var(--bg-elev)", borderColor: "var(--line)" }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="display text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
      {lede ? <p className="mt-5 text-lg leading-relaxed muted">{lede}</p> : null}
    </div>
  );
}
