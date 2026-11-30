# scripts/

## create-google-forms.gs

Creates all 13 PG1 intranet forms in Google Forms in one run, with the fields
taken from the existing pg1restaurants.com forms.

**Run it**

1. [script.google.com](https://script.google.com) → **New project**, signed in
   as a `@pg1restaurants.com` user
2. Paste the file over the default `Code.gs` and save
3. **Run → `createAllForms`**, approve the permission prompt
4. **View → Execution log**, copy the block between the `COPY FROM HERE`
   markers

That block is already in `KEY=value` form, one line per form, matching the env
names the site reads. Paste it back and the variables can be set in Vercel as-is.

**What each form gets**

- Restricted to the PG1 Workspace domain (`setRequireLogin`)
- Records the submitter's address (`setCollectEmail`) — the old public Wix
  forms could not tell you who sent anything
- Filed into a Drive folder called *PG1 Intranet Forms*

**Notes**

- Re-running creates a second copy of every form. To rebuild one, delete it in
  Drive and set `ONLY_THESE = ['w2']` at the top.
- **File upload questions cannot be created by script.** Apps Script's Forms
  service has no method for them; Google's own documentation says to add that
  type by hand in the Form editor. The script creates a labelled text field
  instead and lists them at the end of the run. Five need converting:

  | Form | Question |
  |---|---|
  | Supplier Credit Request | Picture of the yellow label |
  | Supplier Credit Request | Picture of the white label |
  | Spirit Night & Fundraiser Request | Organization logo |
  | Catering Tax Exempt Form | Tax exempt form |
  | Catering Tax Exempt Form | Tax exempt form (page 2) |

  To convert one: open the form, add a **File upload** question with the same
  title, then delete the text field it replaced.
- Verified before shipping: 13 forms, 116 questions, every choice question has
  options, every form is domain-restricted and collects the submitter's email.
