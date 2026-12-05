import type { Metadata } from "next";
import { IntranetHeader, SmartLink } from "@/components/intranet";
import { Section } from "@/components/ui";
import { manageHref, type GlossaryEntry } from "@/content/intranet";
import { loadManage, present } from "@/lib/intranet-page";

export const metadata: Metadata = {
  title: "Glossary",
  robots: { index: false, follow: false },
};

const LETTERS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "#"];

function letterFor(term: string): string {
  const first = term[0]?.toUpperCase() ?? "#";
  return /[A-Z]/.test(first) ? first : "#";
}

function group(entries: GlossaryEntry[]): Map<string, GlossaryEntry[]> {
  const groups = new Map<string, GlossaryEntry[]>();
  for (const entry of [...entries].sort((a, b) => a.term.localeCompare(b.term))) {
    const letter = letterFor(entry.term);
    groups.set(letter, [...(groups.get(letter) ?? []), entry]);
  }
  return groups;
}

const anchor = (letter: string) => (letter === "#" ? "numbers" : letter.toLowerCase());

export default async function GlossaryPage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand, intranet, slug } = await loadManage(params, "/glossary");
  const groups = group(present(intranet.glossary));

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Management`}
        title="Glossary"
        lede="Every form, file, phone number and link, A to Z."
        back={{ href: manageHref(slug), label: "Management" }}
      />

      <Section>
        <nav aria-label="Jump to letter">
          <ul className="flex flex-wrap gap-1.5">
            {LETTERS.map((letter) =>
              groups.has(letter) ? (
                <li key={letter}>
                  <a
                    href={`#${anchor(letter)}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-semibold transition-opacity hover:opacity-70"
                    style={{ borderColor: "var(--line)", color: "var(--accent)" }}
                  >
                    {letter}
                  </a>
                </li>
              ) : (
                <li
                  key={letter}
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center text-sm muted opacity-50"
                >
                  {letter}
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {LETTERS.filter((l) => groups.has(l)).map((letter) => (
            <section key={letter} id={anchor(letter)} className="scroll-mt-24">
              <h2 className="display text-3xl" style={{ color: "var(--accent)" }}>
                {letter}
              </h2>
              <ul className="mt-4 space-y-2">
                {groups.get(letter)!.map((entry) => (
                  <li key={entry.term} className="text-sm leading-relaxed">
                    {entry.href ? (
                      <SmartLink href={entry.href} slug={slug} className="font-medium hover:opacity-70">
                        {entry.term}
                      </SmartLink>
                    ) : (
                      <span className="muted">
                        {entry.term} <span className="text-xs">— ask your DO</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
