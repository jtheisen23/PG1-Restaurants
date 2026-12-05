import type { Metadata } from "next";
import Link from "next/link";
import { IntranetHeader, Tile, TileGrid } from "@/components/intranet";
import { Container, Section } from "@/components/ui";
import { coreValues } from "@/content/site";
import { crewHref, intranetForBrand, manageHref } from "@/content/intranet";
import { loadManage } from "@/lib/intranet-page";
import { lockAction } from "../unlock/actions";

type Props = { params: Promise<{ brand: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand } = await params;
  const name = intranetForBrand(brand)?.brand.displayName;
  return {
    title: name ? `${name} management` : "Management",
    robots: { index: false, follow: false },
  };
}

export default async function ManagePage({ params }: Props) {
  const { brand, intranet, slug } = await loadManage(params);
  const { home, maintenance } = intranet;
  const priorities = intranet.priorities ?? [];
  const quickLinks = intranet.quickLinks ?? [];
  const managementFolders = intranet.managementFolders ?? [];
  const bookRecs = intranet.bookRecs ?? [];
  const hasFiles = Boolean(intranet.miscFiles?.length || intranet.driveResources?.length);
  const { contact } = maintenance;

  return (
    <>
      <IntranetHeader
        eyebrow={`${brand.displayName} · Management`}
        title="Management"
        lede={home.lede}
        back={{ href: "/manage", label: "All brands" }}
      />

      {/* Core values and the operating priorities, as they appeared side by
          side on the old site (there, baked into a single image). */}
      {priorities.length ? (
        <Section>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
                Our core values
              </h2>
              <ol className="mt-8 space-y-6">
                {coreValues.map((value, index) => (
                  <li key={value.title} className="flex gap-5">
                    <span
                      className="display shrink-0 text-2xl leading-none"
                      style={{ color: "var(--accent)" }}
                      aria-hidden="true"
                    >
                      {index + 1}.
                    </span>
                    <p className="text-lg leading-snug font-semibold">{value.title}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:border-l lg:pl-16" style={{ borderColor: "var(--line)" }}>
              <h2 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
                Our priorities
              </h2>
              <ol className="mt-8 space-y-8">
                {priorities.map((priority, index) => (
                  <li key={priority.title} className="flex gap-5">
                    <span
                      className="display shrink-0 text-2xl leading-none"
                      style={{ color: "var(--accent)" }}
                      aria-hidden="true"
                    >
                      {index + 1}.
                    </span>
                    <p className="leading-relaxed muted">
                      <strong className="font-semibold" style={{ color: "var(--fg)" }}>
                        {priority.title}:
                      </strong>{" "}
                      {priority.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>
      ) : null}

      {quickLinks.length ? (
        <Section sunk>
          <h2 className="display text-2xl">Quick links</h2>
          <p className="mt-3 text-sm leading-relaxed muted">
            The systems we run on. Each opens in a new tab and asks for its own
            sign-in.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl border p-5 transition-opacity hover:opacity-80"
                  style={{ backgroundColor: "var(--bg-elev)", borderColor: "var(--line)" }}
                >
                  <p className="font-semibold">
                    {link.name}
                    <span aria-hidden="true" className="ml-1.5 text-sm">
                      ↗
                    </span>
                  </p>
                  <p className="mt-1 text-sm leading-snug muted">{link.purpose}</p>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section>
        <h2 className="display text-2xl">Where to go</h2>
        <div className="mt-8">
          <TileGrid>
            <Tile
              href={manageHref(slug, "/hr")}
              title="HR Center"
              body={home.hr}
            />
            <Tile
              href={manageHref(slug, "/requests")}
              title="Requests"
              body={home.requests}
            />
            {intranet.managementContacts ? (
              <Tile
                href={manageHref(slug, "/who-to-contact")}
                title="Who to contact"
                body="What goes through the website, which email handles what, and the chain of command."
              />
            ) : null}
            {intranet.stores?.length ? (
              <Tile
                href={manageHref(slug, "/contacts")}
                title="Contacts"
                body="Every store's phone number, plus third-party and vendor support lines."
              />
            ) : null}
            {managementFolders.map((folder) => (
              <Tile
                key={folder.name}
                href={folder.url}
                title={folder.name}
                body={folder.body ?? ""}
                external
              />
            ))}
            {hasFiles ? (
              <Tile
                href={manageHref(slug, "/files")}
                title="Misc. files"
                body="Training guides, the weekly performance worksheet, benefits, door signs and the rest of the shared Drive."
              />
            ) : null}
            {intranet.glossary?.length ? (
              <Tile
                href={manageHref(slug, "/glossary")}
                title="Glossary"
                body="Every form, file, phone number and link, A to Z."
              />
            ) : null}
            {intranet.faq?.length ? (
              <Tile
                href={manageHref(slug, "/faq")}
                title="FAQ"
                body="New hires, terminations, payroll errors, emergencies and more."
              />
            ) : null}
            {maintenance.portal ? (
              <Tile
                href={maintenance.portal}
                title="Maintenance requests"
                body={maintenance.note}
                external
              />
            ) : (
              <Tile
                href={manageHref(slug, "/requests#maintenance")}
                title="Maintenance needs"
                body={`Text ${contact.name} at ${contact.phone}.`}
              />
            )}
          </TileGrid>
        </div>

        {maintenance.portal ? (
          <p className="mt-8 text-sm leading-relaxed muted">
            Urgent maintenance? Call {contact.name} on{" "}
            <a
              href={`tel:${contact.phone.replace(/\D/g, "")}`}
              className="font-semibold"
              style={{ color: "var(--accent)" }}
            >
              {contact.phone}
            </a>{" "}
            after submitting a request.
          </p>
        ) : null}
      </Section>

      {bookRecs.length ? (
        <Section sunk id="book-recs">
          <h2 className="display text-2xl">Book recs</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bookRecs.map((book) => (
              <li key={book.title}>
                <a
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col rounded-2xl border p-6 transition-opacity hover:opacity-80"
                  style={{ backgroundColor: "var(--bg-elev)", borderColor: "var(--line)" }}
                >
                  <p className="display text-xl">
                    {book.title}
                    <span aria-hidden="true" className="ml-1.5 text-sm">
                      ↗
                    </span>
                  </p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed muted">
                    {book.subtitle}
                  </p>
                  <p className="mt-4 text-sm font-semibold">{book.author}</p>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Container>
        <div
          className="flex flex-wrap items-center justify-between gap-4 border-t py-10"
          style={{ borderColor: "var(--line)" }}
        >
          <p className="text-sm muted">
            This area is open to anyone with the {brand.displayName} management
            password. Don&rsquo;t share it outside the management team.
            {intranet.crew ? (
              <>
                {" "}Looking for the{" "}
                <Link href={crewHref(slug)} className="font-semibold" style={{ color: "var(--accent)" }}>
                  crew area
                </Link>
                ?
              </>
            ) : null}
          </p>
          <form action={lockAction}>
            <input type="hidden" name="brand" value={slug} />
            <button
              type="submit"
              className="rounded-full border px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-70"
              style={{ borderColor: "var(--line)", color: "var(--fg)" }}
            >
              Lock Management
            </button>
          </form>
        </div>
      </Container>
    </>
  );
}
