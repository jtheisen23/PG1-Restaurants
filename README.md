# PG1 Restaurants — website

A rebuild of [pg1restaurants.com](https://www.pg1restaurants.com/) as a modern,
fast, accessible marketing site.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4
**Auth:** Auth.js v5 + Google Workspace SSO for the staff intranet.
**Output:** public marketing pages plus a gated, per-brand staff intranet.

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
`AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` or `AUTH_SECRET` is missing, every crew
page rewrites to `/locked`; if a brand's management password (or `AUTH_SECRET`,
which signs the unlock cookie) is missing, that brand's management pages do
too. Verified — with nothing configured, every crew and management page returns
the locked page with zero content leakage.

Two areas per brand, two different doors:

| Area | Who gets in | How |
|---|---|---|
| `/crew/<brand>` | Anyone with a Google account on a domain in `ALLOWED_EMAIL_DOMAINS` | Google Workspace SSO |
| `/manage/<brand>` | Anyone who knows that brand's management password | Shared password, as on the old Wix sites |

**Each brand's management area has its own password**, because each brand's old
site did. Jersey Mike's and MÓGŪ share one intranet and so one password,
`MANAGE_PASSWORD`; Dave's Hot Chicken uses `MANAGE_PASSWORD_DHC`. Unlocking one brand's area never unlocks another's: the
cookie (`pg1_manage_<intranet>`) and the signed token inside it are both bound
to that intranet. The management pages also re-check the cookie themselves, so
an oddly-encoded URL (`/manage/jersey%2Dmikes`) can't slip past the middleware.

Management deliberately does **not** use SSO. That was the owner's call, and it
matches how the old site worked — but it is weaker, and worth being clear about:
a shared password gives no record of who came in, cannot be revoked for one
person, and leaks permanently once anyone passes it on. Rotating it locks
everyone out at once. See `src/manage-gate.ts`.

The unlock cookie is a signed, expiring token (HMAC-SHA256 over `AUTH_SECRET`,
30 days), never the password itself, and is HttpOnly + SameSite=Lax + Secure in
production. Changing `AUTH_SECRET` invalidates every outstanding token
immediately — that is the fast way to kick everybody out.

Domain enforcement happens in the `signIn` callback in `src/auth.ts`, not via
Google's `hd` parameter — `hd` is a UI hint on the account chooser and is not a
security control.

Verified behaviour: signed out → redirect to `/signin` with a `callbackUrl`;
no management cookie → `/manage/<brand>/*` redirects to `/manage/unlock` with
a `callbackUrl`; wrong password → the form re-renders with an error after a
deliberate pause; a brand with no management area (Dave's, Dog Haus, a typo) →
404; **Lock Management** → that brand's cookie is deleted.

### Status: configured on the production deployment

Google SSO is live on `pg1-restaurants.vercel.app`. `AUTH_GOOGLE_ID`,
`AUTH_GOOGLE_SECRET` and `AUTH_SECRET` are set for production, preview and
development. `ALLOWED_EMAIL_DOMAINS` is `pg1restaurants.com`, so any signed-in staff member
reaches the crew pages. Management is separate: Jersey Mike's and MÓGŪ need
`MANAGE_PASSWORD`, Dave's Hot Chicken needs `MANAGE_PASSWORD_DHC`.

**Google matches redirect URIs exactly**, so a hostname only works once its
callback is registered on the OAuth client. Production is registered. To sign
in anywhere else, add that hostname's callback in Google Cloud Console →
Credentials → the OAuth client → Authorized redirect URIs:

    http://localhost:3000/api/auth/callback/google          (local dev)
    https://<branch-alias>.vercel.app/api/auth/callback/google  (preview)

Until then those environments reach the sign-in page and fail at Google with
`redirect_uri_mismatch` rather than showing the locked page — the secrets are
present, so the gate opens; it is Google that refuses the unregistered
callback.

### Setting it up again (new domain, new project)

1. Google Cloud Console → APIs & Services → Credentials → **Create OAuth client
   ID** → Web application.
2. Authorised redirect URI: `https://YOUR-DOMAIN/api/auth/callback/google`
3. Set `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, and `AUTH_SECRET`
   (`npx auth secret` generates one).
4. Set `ALLOWED_EMAIL_DOMAINS`. The site is consolidating onto
   `pg1restaurants.com`, so that should be the only entry unless staff still
   sign in with legacy `valleysubsva.com` (the former Sub Valley domain) or
   `inspiredhc.com` accounts.

The shared `MANAGE_PASSWORD` is the weak link. The Workspace-native answer is
to put `/manage` behind SSO as well and check membership of a Google Group
(`managers@pg1restaurants.com`) via the Admin SDK, which needs a service account
with domain-wide delegation. Worth doing whenever the team is ready.

### Why the forms are Google Forms

Several intranet forms collect SSN digits or bank routing and account numbers.
Rebuilding those as native forms would put that data through this app's request
logs, error tracking and email — a liability with no upside. Workspace-restricted
Google Forms give PG1 access control, responses in Sheets, and an audit trail
for free, and PG1 already runs on Google.

Each form reads a published Google Form URL from its own env var — the names
are listed against each form in `src/content/intranet/jm.ts`, and
`scripts/create-google-forms.gs` creates the forms and prints the values ready
to paste (see `scripts/README.md`). Unset means the page shows "not set up yet" plus the HR
contact — never a dead form. The direct-deposit card also links to Paychex Flex,
where employees can change their own bank details without the data touching
anyone's inbox.

## Crew and management, per brand

Each brand runs its stores a little differently — different forms, contacts
and processes — so every brand gets its own crew and management area.

| Brand | Crew | Management | Password |
|---|---|---|---|
| Jersey Mike's | `/crew/jersey-mikes` | `/manage/jersey-mikes` | `MANAGE_PASSWORD` |
| MÓGŪ | `/crew/mogu` | `/manage/mogu` | `MANAGE_PASSWORD` |
| Dave's Hot Chicken | none — the old site had no crew area | `/manage/daves-hot-chicken` | `MANAGE_PASSWORD_DHC` |
| Dog Haus | not yet | not yet | — |

`/crew` and `/manage` show a brand picker, and each brand's public page links to
its areas.

**Jersey Mike's** mirrors the Crew and Management menus on
[pg1restaurants.com/jm](https://www.pg1restaurants.com/jm):

- **Crew** (Google sign-in): new hire info (uniform with buy links, apps,
  underage rules, benefits), who to contact, and the W2, direct deposit and
  resignation forms.
- **Management** (password): core values, priorities, quick links and book
  recommendations; the **HR Center** (12 forms); **Requests** (10 forms plus
  maintenance); who to contact; store and vendor contacts; misc. files, Drive
  folders and systems; an A–Z **glossary**; and the **FAQ**.

**MÓGŪ** shows exactly the Jersey Mike's content under its own name and logo —
it is the same intranet (`jm`) mapped to two brands, so it can't drift.

**Dave's Hot Chicken** mirrors the Management area of
[inspiredhc.com](https://www.inspiredhc.com/), which is all that site had: the
**HR Center** (9 forms) and **Requests** (3 forms, plus texting Terry for
maintenance). Its Management page also showed *Training* and *Drive* headings
that didn't link anywhere, so they aren't carried over.

Only the forms, maintenance and an HR contact are required of a brand. Every
other section (crew area, contacts, files, glossary, FAQ, priorities…) is
optional: a brand without it simply has no tile for it, and the URL 404s.

The content lives in `src/content/intranet/jm.ts` and `dhc.ts` (types in
`types.ts`). Links
inside it are written as `@crew/forms` or `@manage/hr#promotion` and resolve to
whichever brand is being viewed.

### Adding a brand (Dog Haus next)

1. Write `src/content/intranet/<id>.ts` exporting an `Intranet`, following
   `jm.ts`.
2. In `src/intranet-access.ts`, add the id to `IntranetId`, map the brand's slug
   to it, and add a case to `managePasswordFor` that reads a new variable such
   as `MANAGE_PASSWORD_DH`. Write it out as `process.env.MANAGE_PASSWORD_DH`:
   the middleware can't reliably read a variable whose name is computed.
3. Register it in `intranets` in `src/content/intranet/index.ts` — TypeScript
   refuses to build until you do.
4. Set the password variable in Vercel. Until it is set, that brand's
   management pages show the locked page.
5. Its forms: a copy of `scripts/create-google-forms.gs` with that brand's
   questions and prefixed variable names (`GOOGLE_FORM_DH_W2`).

### Old links

`next.config.ts` redirects the old Wix paths (`/jm`, `/about-4`, `/about-5`,
`/glossary`, `/faq`…) and this rebuild's first intranet URLs (`/crew/forms`,
`/manage/requests`…) to the Jersey Mike's pages, so bookmarks keep working when
the domain moves here. The old inspiredhc.com paths (`/management`, `/hr`, `/requests`) redirect to
the Dave's pages too, but only for requests to that host — they apply if that
domain is ever pointed here. All are temporary (307) while more brands move
over.

### Files still hosted by Wix

Some files — the uniform guideline, benefits flyer and open-enrollment slides,
training guides, the weekly performance sheet, core values printout and a few
more — are still served from the old site's file store at
`pg1restaurants.com/_files/ugd/…`, as are a few old blog posts. They work today
but **stop working when the domain moves off Wix**. Before cut-over, move them
into Google Drive (or `public/`) and update the `FILES` map at the top of
`jm.ts`; every one goes through its `wixFile()` helper, so they are all in one
place.

## Content provenance

All copy lives in [`src/content/site.ts`](src/content/site.ts), the single
source of truth. Swap it for a CMS later without touching components.

- **Verbatim from the live site:** company story, the six core values, HQ
  address, the "we are looking for team players who…" list, leadership names
  and titles, brand leadership, order destinations, phone number.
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

- **Logos.** Supplied by PG1, who confirmed they have permission to use the
  franchise marks. They live in `public/logos/` and are rendered through
  `src/components/logo.tsx`.

  The PG1 and MÓGŪ marks have black lettering that disappears on a dark
  background, so `-dark.png` variants were generated: near-greyscale dark pixels
  recoloured to cream, while saturated brand colours (the blue "1", the green
  mushroom and "MODERN") and light pixels (the mushroom stem) were left
  untouched. Jersey Mike's and Dave's are full-colour badges and work on both
  backgrounds as supplied, so they have no variant.

  Both files sit in the markup and CSS picks one, because the theme can come
  from the OS *or* the manual toggle — a `<picture>` media query would only
  catch the first. The visible image carries the alt text; the hidden twin is
  `aria-hidden` so screen readers don't hear the name twice.

- **Headings use Source Serif 4**, self-hosted by `next/font` at build time — no
  third-party request for visitors and no layout shift. It replaced a system
  serif stack that resolved to a different typeface on every platform (Iowan
  Old Style on macOS, Palatino Linotype on Windows, Georgia elsewhere), so the
  site looked materially different depending on the machine. Fraunces was tried
  first and rejected: its J has a heavy ball terminal that drops below the
  baseline, which is distracting in "Jersey Mike's" — the place it appeared
  most. Body text stays on the system stack, where SF Pro and Segoe UI are
  excellent and cost nothing.
- **Team photos render at quality 90**, not the default 75, which needs
  `images.qualities` in `next.config.ts` on Next 16. The sources are already
  compressed, so re-encoding them at 75 compounded the artifacts. Half of them
  are 400x400 or smaller; that resolution, not the code, is the remaining
  limit on how sharp they can look.
- **Neutrals are cool**, not warm. They were picked to sit with the original
  ember accent; against the logo blue a warm cream read as a mismatch. Every
  pairing was re-checked against WCAG AA after the shift — worst case 4.56:1.
- **Accent colour** is `#0a71b4`, sampled directly from the "1" in the PG1
  logo. Dark mode uses `#55aee7` — the same hue lightened for a dark ground.
  Every accent pairing clears WCAG AA: 4.91:1 as text on cream, 5.21:1 for
  white on the accent button, 7.83:1 in dark mode.
- **Light + dark**, driven by CSS custom properties in `src/app/globals.css`.
  An inline script applies the stored theme before paint, so there's no flash.
  Theme state is read via `useSyncExternalStore` from `<html data-theme>`.
- **Accessibility:** skip link, visible focus rings, `aria-current` on the
  active nav item, labelled form fields, `prefers-reduced-motion` respected.
- Verified at 390px and 1440px in both themes: no console errors, no
  horizontal overflow.

---

## What's not built yet

1. **Photography.** Headshots drop into `public/team/` (see that folder's
   README) and appear automatically — no code change. Food, store and crew
   photography is still the remaining visual gap.
2. **One remaining cross-domain address.** `tony@inspiredhc.com` is still on the
   leadership page, because replacing it means knowing whether a
   `@pg1restaurants.com` mailbox exists for him. Left working rather than
   guessed at.
3. **The full Jersey Mike's form set.** The 13 forms from the first version are
   live. The 25 forms that mirror the old site, pull-downs included, need
   creating by running `scripts/create-google-forms.gs` and pasting its output
   into Vercel, then converting seven upload questions by hand — see
   `scripts/README.md`. Until then the 12 new forms show the HR fallback.
   Dave's 12 forms need the same, from `scripts/create-google-forms-dhc.gs`.
4. **Public store locations.** The intranet has all 51 store phone numbers, but
   no street addresses — the public site still links out to each brand's
   corporate locator. A proper locations page needs the addresses.
5. **Group-based manager roles**, replacing the shared `MANAGE_PASSWORD` (see
   above).
6. **Intranet navigation.** Intranet pages currently reuse the public site
   header, so staff see "Apply Now" while signed in. A dedicated intranet shell
   would be tidier.
7. **Franchisor brand approval.** Jersey Mike's and Dave's Hot Chicken both
   have rules about franchisee sites using their marks. Worth clearing before
   launch.
8. **Analytics and a CMS**, if PG1 wants to edit content without a developer.
9. **Dog Haus**'s crew and management areas, and a crew area for Dave's Hot
   Chicken if it wants one. `MANAGE_PASSWORD_DHC` also needs setting in Vercel
   before Dave's management area opens.
10. **Wix-hosted files** need moving before the domain leaves Wix (see above).
