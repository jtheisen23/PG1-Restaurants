# PG1 Restaurants — website

A rebuild of [pg1restaurants.com](https://www.pg1restaurants.com/) as a modern,
fast, accessible marketing site.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4
**Output:** 13 routes, all static except the application endpoint.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npx eslint .    # lint
```

---

## ⚠️ Read this first: the current site publishes internal HR material

While pulling content from the live Wix site, the crawl found that a large part
of it is an **employee intranet served publicly, with no login**. Anyone who
finds the URLs can reach:

| Live page | What's exposed |
|---|---|
| `/about-5` (HR Center) | New-hire intake form — employee legal name, pay rate, underage status, rehire history; raise/promotion request forms |
| `/direct-deposit-changes` | Direct deposit change form |
| `/employee-number` | W2 request form |
| `/resignation-form` | Resignation form |
| `/about-4` (New Hire Info) | Onboarding instructions, Paychex Flex payroll login, benefits deck |
| `/glossary` | ~25 vendor/support accounts and phone numbers, plus a dozen Google Drive folder links (manager guides, policy guides, pay-card info) |
| `/about-3-2`, `/about-3-3` | Internal contact directory and request routing |
| `/jm` | Full operations directory — 13 named staff with direct email addresses |

Two separate problems: internal operational material is publicly indexed, and
**forms that collect employee PII are publicly reachable**, which invites both
scraping and bogus submissions.

**This rebuild deliberately contains none of it.** The public site here is
marketing, brands, leadership, careers and contact only. The intranet needs a
decision before it moves anywhere — see "What's not built yet" below.

---

## Content provenance

All copy lives in [`src/content/site.ts`](src/content/site.ts), the single
source of truth. Swap it for a CMS later without touching components.

- **Verbatim from the live site:** company story, the six core values, HQ
  address, the "we are looking for team players who…" list, leadership names
  and titles, brand leadership, order/review destinations, phone number.
- **Written for this rebuild:** the one-line gloss under each core value, brand
  blurbs, section headings. These are editorial and should be reviewed.
- **Marked `NEEDS REVIEW`:** `applicationPositions` (the live form's position
  list wasn't exposed in the HTML) and the referral bonus terms (sourced from a
  third-party listing, not the site itself).

### What the live site revealed that search results did not

PG1 is **not** a single-brand Jersey Mike's franchisee. It is a multi-concept
group: Jersey Mike's (2015), Dave's Hot Chicken (2025, with Inspired
Hospitality Collective) and MÓGŪ Modern Chinese Kitchen (2026). The site
structure here reflects that.

---

## The application form

`POST /api/apply` **fails closed**. With no destination configured it returns
503 and the UI tells the applicant to phone or email instead — a form that
silently drops real applications is worse than no form.

Configure one of these, then redeploy:

```bash
# Option A — POST the JSON anywhere (ATS, Zapier, Make, n8n)
APPLICATIONS_WEBHOOK_URL="https://..."

# Option B — email it
RESEND_API_KEY="re_..."
APPLICATIONS_TO_EMAIL="hiring@pg1restaurants.com"
APPLICATIONS_FROM_EMAIL="careers@pg1restaurants.com"   # optional
```

If PG1 already runs an ATS (Workstream is common for Jersey Mike's
franchisees), point `APPLICATIONS_WEBHOOK_URL` at it or replace the form with
the ATS's own embed rather than maintaining two intake paths.

---

## Design notes

- **No web fonts.** Typography uses high-quality system stacks, so there is no
  render-blocking font fetch and no third-party request.
- **Light + dark**, driven by CSS custom properties in `src/app/globals.css`.
  An inline script applies the stored theme before paint, so there's no flash.
  Theme state is read via `useSyncExternalStore` from `<html data-theme>`.
- **Accessibility:** skip link, visible focus rings, `aria-current` on the
  active nav item, labelled form fields, `prefers-reduced-motion` respected.
- Verified at 390px and 1440px in both themes: no console errors, no
  horizontal overflow.

---

## What's not built yet

1. **Photography.** The biggest visual gap. Every section is typographic
   because there are no licensed brand/store/team photos in hand. Real food and
   crew photography would transform this.
2. **The employee intranet.** Needs a decision: move it behind auth on this
   site, move it into a tool built for it (Google Workspace, Notion, an HR
   portal), or leave it where it is. It should not be rebuilt as public pages.
3. **Store locations.** The live site links out to each brand's corporate
   locator. A PG1-owned locations page with addresses and hours would be a real
   improvement, but needs the store list.
4. **Franchisor brand approval.** Jersey Mike's and Dave's Hot Chicken both
   have rules about franchisee sites using their marks. Worth clearing before
   launch.
5. **Analytics and a CMS**, if PG1 wants to edit content without a developer.
