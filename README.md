# PG1 Restaurants — website

A rebuild of [pg1restaurants.com](https://www.pg1restaurants.com/) as a modern,
fast, accessible marketing site.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4
**Auth:** Auth.js v5 + Google Workspace SSO for the staff intranet.
**Output:** 25 routes — public marketing pages plus a gated intranet.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npx eslint .    # lint
```

---

## The intranet is now behind Google Workspace SSO

The live Wix site serves most of its content as a **public employee intranet
with no login** — HR intake collecting employee legal names and pay rates,
direct deposit forms collecting bank routing and account numbers, W2 requests
collecting SSN digits, the Paychex payroll login, ~25 vendor accounts, a dozen
Google Drive folder links, and a staff directory of 13 named people.

In this rebuild all of that sits behind Google sign-in, restricted to PG1
Workspace domains.

### How the gate works

`src/middleware.ts` protects `/crew/*` and `/manage/*`. It **fails closed**: if
`AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` or `AUTH_SECRET` is missing, every
protected route rewrites to `/locked` and renders nothing of the intranet.
Verified — with no auth configured, all eight intranet routes return the locked
page with zero content leakage.

Two tiers:

| Area | Who gets in |
|---|---|
| `/crew` | Anyone signing in with a Google account on a domain in `ALLOWED_EMAIL_DOMAINS` |
| `/manage` | Same, and additionally listed in `MANAGER_EMAILS` (if that var is unset, any signed-in staff member qualifies) |

Domain enforcement happens in the `signIn` callback in `src/auth.ts`, not via
Google's `hd` parameter — `hd` is a UI hint on the account chooser and is not a
security control.

Verified behaviour: signed out → redirect to `/signin` with a `callbackUrl`;
non-manager → `/crew` renders but `/manage` redirects back with an explanation;
manager → full access.

### Setting up Google SSO

1. Google Cloud Console → APIs & Services → Credentials → **Create OAuth client
   ID** → Web application.
2. Authorised redirect URI: `https://YOUR-DOMAIN/api/auth/callback/google`
3. Set `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, and `AUTH_SECRET`
   (`npx auth secret` generates one).
4. Set `ALLOWED_EMAIL_DOMAINS`. The site is consolidating onto
   `pg1restaurants.com`, so that should be the only entry unless staff still
   sign in with legacy `valleysubsva.com` (the former Sub Valley domain) or
   `inspiredhc.com` accounts.

`MANAGER_EMAILS` is a stopgap. The Workspace-native answer is a Google Group
(`managers@pg1restaurants.com`) checked via the Admin SDK, which needs a service
account with domain-wide delegation. Worth doing once the list stops fitting in
an env var.

### Why the forms are Google Forms

Several intranet forms collect SSN digits or bank routing and account numbers.
Rebuilding those as native forms would put that data through this app's request
logs, error tracking and email — a liability with no upside. Workspace-restricted
Google Forms give PG1 access control, responses in Sheets, and an audit trail
for free, and PG1 already runs on Google.

Each form reads a published Google Form URL from its own env var (see
`.env.example`). Unset means the page shows "not set up yet" plus the HR
contact — never a dead form. The direct-deposit card also links to Paychex Flex,
where employees can change their own bank details without the data touching
anyone's inbox.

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
2. **One remaining cross-domain address.** `tony@inspiredhc.com` is still on the
   leadership page, because replacing it means knowing whether a
   `@pg1restaurants.com` mailbox exists for him. Left working rather than
   guessed at.
3. **Google Forms themselves.** The intranet pages are built and gated, but the
   forms need creating in Google Forms and their URLs adding to the env. Until
   then each card shows the HR fallback.
4. **Public store locations.** The intranet has all 51 store phone numbers, but
   no street addresses — the public site still links out to each brand's
   corporate locator. A proper locations page needs the addresses.
5. **Group-based manager roles**, replacing `MANAGER_EMAILS` (see above).
6. **Intranet navigation.** Intranet pages currently reuse the public site
   header, so staff see "Apply Now" while signed in. A dedicated intranet shell
   would be tidier.
7. **Franchisor brand approval.** Jersey Mike's and Dave's Hot Chicken both
   have rules about franchisee sites using their marks. Worth clearing before
   launch.
8. **Analytics and a CMS**, if PG1 wants to edit content without a developer.
