import type { Intranet } from "./types";

/**
 * Dave’s Hot Chicken (Inspire DHC).
 *
 * Mirrors the old inspiredhc.com site, whose only staff area was Management:
 * an HR page and a Requests page (Dec 2026). It had no crew area, so this
 * brand has management pages only. Its Management page also showed Training
 * and Drive headings, but neither linked anywhere, so they aren’t carried
 * over; add them here once there is something to point at.
 */
export const dhc: Intranet = {
  id: "dhc",
  servedBy: "Dave’s Hot Chicken",

  // The old site gave no HR address. PG1 HR is the closest fit: the same
  // owners, and Terry already handles maintenance for both brands.
  hrEmail: "hr@pg1restaurants.com",

  home: {
    summary: "The HR Center and requests.",
    lede: "The HR Center and requests — the forms a Dave’s manager needs, in one place.",
    hr: "New hires and transfers, raises and promotions, terminations, leave, background checks, personal changes, write-ups and incident reports.",
    requests: "Store needs, culture and hiring needs, PTO and maintenance.",
  },

  /**
   * Google Forms, as for Jersey Mike’s (see jm.ts for why). The questions —
   * every dropdown included, with the old site’s options — are defined in
   * scripts/create-google-forms-dhc.gs, and the `env` names here must match it.
   */
  forms: [
    // HR Center
    {
      id: "new-hire",
      title: "New hire / transfer",
      description:
        "New employees, rehires and transfers between stores. If they’re 14 or 15, submit their work permit in Harri and keep a printed copy in the store.",
      env: "GOOGLE_FORM_DHC_NEW_HIRE",
      section: "hr",
      sensitive: "Collects the employee’s legal name, pay rate and underage status.",
    },
    {
      id: "promotion",
      title: "Raises & promotions",
      description:
        "New positions and pay rates, part-time to full-time moves and back, and demotions (explain those in the notes).",
      env: "GOOGLE_FORM_DHC_PROMOTION",
      section: "hr",
    },
    {
      id: "termination-involuntary",
      title: "Involuntary termination",
      description:
        "When the company ends someone’s employment: the reason, previous warnings, who terminated them and whether they’re eligible for rehire.",
      env: "GOOGLE_FORM_DHC_TERMINATION_INVOLUNTARY",
      section: "hr",
    },
    {
      id: "termination-voluntary",
      title: "Voluntary termination",
      description: "The employee chooses to end their own employment.",
      env: "GOOGLE_FORM_DHC_TERMINATION_VOLUNTARY",
      section: "hr",
    },
    {
      id: "leave-of-absence",
      title: "Leave of absence",
      description:
        "For employees who have requested a leave of 8 or more days. HR will connect with the employee to arrange the leave and ask for any documentation needed.",
      env: "GOOGLE_FORM_DHC_LEAVE_OF_ABSENCE",
      section: "hr",
    },
    {
      id: "background-check",
      title: "Background check",
      description: "Request a background check for an employee.",
      env: "GOOGLE_FORM_DHC_BACKGROUND_CHECK",
      section: "hr",
    },
    {
      id: "personal-changes",
      title: "Employee personal changes",
      description: "Address, direct deposit or tax exemption changes.",
      env: "GOOGLE_FORM_DHC_PERSONAL_CHANGES",
      section: "hr",
    },
    {
      id: "write-up",
      title: "Write-up",
      description: "Record a write-up, with a photo of the signed written warning — both sides.",
      env: "GOOGLE_FORM_DHC_WRITE_UP",
      section: "hr",
    },
    {
      id: "incident-report",
      title: "Incident report",
      description: "Report an injury at work, including any medical attention the employee needed.",
      env: "GOOGLE_FORM_DHC_INCIDENT_REPORT",
      section: "hr",
      sensitive: "Collects injury and medical provider details.",
    },

    // Requests
    {
      id: "store-needs",
      title: "Store needs",
      description: "Anything the store needs. Be specific, and give a quantity.",
      env: "GOOGLE_FORM_DHC_STORE_NEEDS",
      section: "requests",
    },
    {
      id: "hiring-needs",
      title: "Culture & hiring needs",
      description:
        "The position, the pay range and what’s needed. Note any dates you can’t hold interviews, and add your availability in Harri first.",
      env: "GOOGLE_FORM_DHC_HIRING",
      section: "requests",
    },
    {
      id: "pto",
      title: "PTO request",
      description:
        "Multi-units, managers and lead assists. A multi-unit submits it, once the multi-unit and/or manager has approved it.",
      env: "GOOGLE_FORM_DHC_PTO",
      section: "requests",
    },
  ],

  maintenance: {
    note: "Text Terry with your name, store number, how urgent it is, what equipment, and a description of exactly what is wrong.",
    contact: { name: "Terry", phone: "(540) 836-6926" },
  },
};
