import { Card } from "./ui";
import { chainOfCommand } from "@/content/intranet";

/**
 * Shared by /crew/who-to-contact and /manage/who-to-contact. The two areas sit
 * behind different doors (Google SSO vs the management password), so the page
 * exists twice; the content below is the single copy.
 */
export function WhoToContactBody() {
  return (
    <>
      <Card>
        <h2 className="display text-2xl">If you&rsquo;re having an issue with…</h2>
        <ul className="mt-6 space-y-px overflow-hidden rounded-xl">
          {chainOfCommand.escalation.map((row) => (
            <li
              key={row.issue}
              className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between"
              style={{ backgroundColor: "var(--bg-sunk)" }}
            >
              <span className="text-sm font-semibold">{row.issue}</span>
              <span className="text-sm muted">{row.who}</span>
            </li>
          ))}
        </ul>
      </Card>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {chainOfCommand.routes.map((route) => (
          <Card key={route.title}>
            <h2 className="text-lg font-semibold">{route.title}</h2>
            <ul className="mt-4 space-y-2">
              {route.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <span aria-hidden="true" style={{ color: "var(--accent)" }}>
                    •
                  </span>
                  <span className="muted">{item}</span>
                </li>
              ))}
            </ul>
            {"note" in route && route.note ? (
              <p
                className="mt-5 text-sm leading-relaxed font-semibold"
                style={{ color: "var(--accent)" }}
              >
                {route.note}
              </p>
            ) : null}
          </Card>
        ))}
      </div>
    </>
  );
}
