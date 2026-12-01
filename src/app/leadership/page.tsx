import type { Metadata } from "next";
import { leadership, leadershipGroups } from "@/content/site";
import { Container, Section, SectionHeading } from "@/components/ui";
import { Avatar } from "@/components/avatar";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "The founders and leadership team of PG1 Restaurants, a multi-concept restaurant group based in Charlottesville, Virginia.",
};

export default function LeadershipPage() {
  return (
    <>
      <div className="border-b py-16 sm:py-20" style={{ borderColor: "var(--line)" }}>
        <Container>
          <SectionHeading
            eyebrow="Our people"
            title="Meet our leaders."
            lede="Six founders, four operating partners, and a support center built to make the restaurants better."
          />
        </Container>
      </div>

      {leadershipGroups.map((group, gi) => {
        const people = leadership.filter((p) => p.group === group);
        if (!people.length) return null;
        return (
          <Section key={group} sunk={gi % 2 === 1}>
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase muted">
              {group}
            </h2>
            {/* gap-px + per-cell outline draws the dividers, so a part-full last
                row stays blank instead of showing a block of divider colour. */}
            <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-3"
              style={{ borderColor: "var(--line)", backgroundColor: "var(--bg-elev)" }}
            >
              {people.map((person) => (
                <li
                  key={person.name}
                  className="p-6 outline-1 sm:p-7"
                  style={{ backgroundColor: "var(--bg-elev)", outlineColor: "var(--line)" }}
                >
                  <Avatar name={person.name} size={76} />
                  <p className="mt-4 text-lg font-semibold">{person.name}</p>
                  <p className="mt-1 text-sm leading-snug muted">{person.title}</p>
                  {/* Not everyone has a published address yet; omit the link
                      rather than render a mailto that goes nowhere. */}
                  {"email" in person && person.email ? (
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
        );
      })}
    </>
  );
}
