# scripts/

## create-google-forms.gs

Creates all 25 Jersey Mike's & MÓGŪ intranet forms in Google Forms in one run.
MÓGŪ uses exactly the same forms as Jersey Mike's, so there is one set.

The fields come from the forms on the old pg1restaurants.com Jersey Mike's
pages — the Crew menu, the HR Center and Requests — with the same questions in
the same order, the same required flags, and **every pull-down with the same
options** (store numbers, positions, reasons for separation, pay-rate reasons,
suppliers and so on).

| Where it shows on the site | Forms |
|---|---|
| Crew → Forms | W2 Request, Direct Deposit Change, Resignation |
| Management → HR Center | New Hire, Raises/Promotions/Changes, Involuntary and Voluntary Termination, Leave of Absence, Shared Employees, Background Check, Employment Verification, Employee Personal Changes, Retropay, Incident/Injury Report, Write-up |
| Management → Requests | Store Needs, Credits, Marketing Opportunities, Culture/Training Needs, PTO Request, Spirit Night Poster, Fundraiser Request, Spirit Night/Fundraiser Check, Tax Exempt, Hiring Needs |

**Run it**

1. [script.google.com](https://script.google.com) → **New project**, signed in
   as a `@pg1restaurants.com` user
2. Paste the file over the default `Code.gs` and save
3. **Run → `createAllForms`**, approve the permission prompt
4. **View → Execution log**, copy the block between the `COPY FROM HERE`
   markers

That block is already in `KEY=value` form, one line per form, matching the env
names the site reads (they are listed against each form in
`src/content/intranet/jm.ts`). Set them in Vercel → Project → Settings →
Environment Variables. The pages read them on every request, so no redeploy is
needed.

**What each form gets**

- Restricted to the PG1 Workspace domain (`setRequireLogin`)
- Records the submitter's address (`setCollectEmail`) — the old public Wix
  forms could not tell you who sent anything
- Filed into a Drive folder called *PG1 Forms — Jersey Mike's & MÓGŪ*
- Short-answer checks the old forms didn't have: email questions must be an
  email address, *Last 4 of SSN* must be exactly four digits (so nobody can
  paste a full SSN), and the bank routing number must be nine digits

**Where it differs from the old forms, on purpose**

- **Store pull-downs** list all 66 stores, as the old forms did. The labels are
  made consistent (`6030 - Mt Vernon, VA`) and Kannapolis and Lexington Park
  gain the state they were missing, so responses sort and filter cleanly in
  Sheets.
- **New Hire → "If it is a rehire, from which store?"** listed only 44 stores
  on the old form (no Maryland stores at all). It lists all 66 here.
- **Background Check** labelled the employee-name question "Employee Email:
  First/Last". It is "Employee name: First/Last" here.
- **Tax Exempt** told people to email `andrea@pg1restuarants.com` — misspelt,
  so it bounced. It is `andrea@pg1restaurants.com` here.
- **Shared Employees** asked for the end date before the start date. Start
  comes first here.
- **Spirit nights and fundraisers** were one combined form in the first version
  of this script. The old site has three — poster request, fundraiser request
  and check request — and so does this, so `GOOGLE_FORM_SPIRIT_NIGHT` now means
  the poster form only.

**Notes**

- Re-running creates a second copy of every form. To rebuild one, delete it in
  Drive and set `ONLY_THESE = ['w2']` at the top.
- **File upload questions cannot be created by script.** Apps Script's Forms
  service has no method for them; Google's own documentation says to add that
  type by hand in the Form editor. The script creates a labelled text field
  instead and lists them at the end of the run. Seven need converting:

  | Form | Question | Required on the old site |
  |---|---|---|
  | Write-up | Incident form | Yes |
  | Write-up | Incident form (page 2) | Yes |
  | Credits | Picture of the yellow label | No |
  | Credits | Picture of the white label | No |
  | Fundraiser Request | Organization logo | No |
  | Tax Exempt | Tax exempt form | No |
  | Tax Exempt | Tax exempt form (page 2) | No |

  To convert one: open the form, add a **File upload** question with the same
  title (tick *Required* for the two Write-up ones), then delete the text field
  it replaced. File uploads need the responder signed in to Google, which these
  forms already require.
- Verified before shipping: 25 forms, every env name matches the site, every
  pull-down has its options, 66 unique stores.

### Replacing the first set of forms

The first version of this script built 13 forms, and their URLs are already in
Vercel. All 13 names are reused here, so those cards keep working with the old
forms until you paste the new values; the other 12 forms show "not set up yet"
plus the HR contact until theirs are set. After pasting all 25, archive the old
*PG1 Intranet Forms* Drive folder so nobody keeps filling in the old ones.

## create-google-forms-dhc.gs

The same thing for **Dave's Hot Chicken**: all 12 forms from the old
inspiredhc.com Management pages, with the same questions, required flags and
pull-down options. Run it exactly as above. Its variables all start
`GOOGLE_FORM_DHC_`, so they never collide with the Jersey Mike's ones, and its
forms go in a Drive folder called *PG1 Forms — Dave's Hot Chicken*.

| Where it shows on the site | Forms |
|---|---|
| Management → HR Center | New Hire / Transfer, Raises & Promotions, Involuntary and Voluntary Termination, Leave of Absence, Background Check, Employee Personal Changes, Write-up, Incident Report |
| Management → Requests | Store Needs, Culture/Hiring Needs, PTO Request |

Maintenance has no form: the Requests page says to text Terry, as the old site
did.

**Differences from the old forms, on purpose**

- **Store pull-downs** keep the old six stores in the old order, written the
  same way as the Jersey Mike's ones (`1423 - Charlottesville, VA`).
- **Write-up → Store number** was a typed-in answer. It is a pull-down here,
  like every other form, so it can't be misspelt.
- **Voluntary Termination → Part-time/Full-time** said "Part Time / Full Time";
  it now matches the other forms' "Part-time / Full-time".

**One upload to convert by hand:** Write-up → *Signed written warning (both
sides)*, required on the old site.

Verified before shipping: 12 forms, 25 pull-downs with their options, every env
name matches `src/content/intranet/dhc.ts`.

## Another brand

When Dog Haus gets its forms, copy one of these scripts, give it that brand's
questions, and prefix its variable names (for example `GOOGLE_FORM_DH_W2`) so
they never collide.
