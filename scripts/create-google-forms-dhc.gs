/**
 * Creates every Dave's Hot Chicken management form in Google Forms, in one run.
 *
 * Fields are taken from the forms on the old inspiredhc.com Management pages
 * (HR and Requests, Dec 2026) — same questions, same order, same required
 * flags, and every dropdown with the same options — so nothing is lost in the
 * move. Each form is restricted to the PG1 Workspace domain and records the
 * submitter's address, which the old public Wix forms could not do.
 *
 * This is the Dave's copy of create-google-forms.gs (Jersey Mike's & MÓGŪ).
 * Its variable names all start GOOGLE_FORM_DHC_ so they never collide.
 *
 * ONE THING THIS CANNOT DO: Apps Script's Forms service has no method for
 * adding a file upload question — Google's own documentation says to add that
 * type by hand in the Form editor. That question is created here as a text
 * field and listed at the end of the run so you know which one to convert.
 *
 * HOW TO RUN
 *   1. script.google.com -> New project, signed in as a @pg1restaurants.com user
 *   2. Paste this file over the default Code.gs, Save
 *   3. Run -> createAllForms, and approve the permission prompt
 *   4. Open View -> Execution log and copy the block at the end
 *
 * Re-running creates a SECOND copy of every form. To rebuild one form, delete
 * it in Drive and set ONLY_THESE below to its key.
 */

// Leave empty to build everything, or e.g. ['new-hire'] to rebuild some.
var ONLY_THESE = [];

var FOLDER_NAME = "PG1 Forms — Dave's Hot Chicken";

var T = {
  text: 'text',
  para: 'para',          // long answer
  email: 'email',        // short answer, must be an email address
  phone: 'phone',
  date: 'date',
  time: 'time',
  dropdown: 'dropdown',  // a pull-down, as on the old site
  radio: 'radio',        // multiple choice, one answer
  check: 'check',        // a single box to tick
  checks: 'checks',      // tick all that apply
  upload: 'upload',
  info: 'info',          // text only, no answer
};

/**
 * The store pull-down, exactly as the old forms listed it (same six stores,
 * same order). Only the spacing is made consistent with the Jersey Mike's
 * forms and the state added, so responses read the same way in Sheets.
 */
var STORES = [
  '1423 - Charlottesville, VA',
  '1369 - Fredericksburg, VA',
  '1392 - Woodbridge, VA',
  '1506 - Lynchburg, VA',
  '1518 - Roanoke, VA',
  '1565 - Bristol, VA',
];

var PART_FULL = ['Part-time', 'Full-time'];
var YES_NO = ['Yes', 'No'];

var FORMS = [
  // ─────────────────────────── HR Center ──────────────────────────
  {
    key: 'new-hire',
    env: 'GOOGLE_FORM_DHC_NEW_HIRE',
    title: 'New Hire / Transfer',
    description: 'New employees, rehires and transfers between stores.',
    fields: [
      { t: T.text, q: "Who's submitting? (first and last name)", req: true },
      { t: T.text, q: 'Employee legal name (first and last)', req: true },
      { t: T.dropdown, q: 'Primary store number', req: true, choices: STORES },
      { t: T.dropdown, q: 'Position', req: true, choices: ['Crew', 'Shift Lead', 'MIT'] },
      { t: T.email, q: 'New hire email', req: false },
      { t: T.phone, q: 'New hire phone', req: false },
      { t: T.date, q: 'Start date', req: true },
      { t: T.dropdown, q: 'Part-time / Full-time', req: true, choices: PART_FULL },
      { t: T.text, q: 'Starting pay', req: true },
      { t: T.dropdown, q: 'Is this a rehire or transfer?', req: false, choices: ['Rehire', 'Transfer'] },
      { t: T.check, q: 'If this is a rehire, have they been unemployed by DHC for 3 or more months?', req: false, choices: ['Yes'],
        help: 'If longer than 3 months their direct deposit and tax paperwork needs to be resubmitted.' },
      { t: T.dropdown, q: 'Underage (14/15yo)?', req: true, choices: ['Yes, underage', 'No, 16+'] },
      { t: T.check, q: 'If underage, you submitted workers permit in Harri and have a hard copy printed in store', req: false, choices: ['Yes'] },
      { t: T.check, q: 'Will this person need a background check done? (management team)', req: false, choices: ['Yes'] },
      { t: T.para, q: 'Notes (any other stores, transfer store, etc.)', req: false },
    ],
  },
  {
    key: 'promotion',
    env: 'GOOGLE_FORM_DHC_PROMOTION',
    title: 'Raises & Promotions',
    description: 'New positions and pay rates, part-time/full-time moves and demotions.',
    fields: [
      { t: T.text, q: "Who's submitting? (first and last name)", req: true },
      { t: T.text, q: 'Employee name (first and last)', req: true },
      { t: T.dropdown, q: 'Current store number', req: true, choices: STORES },
      { t: T.date, q: 'Effective date', req: true },
      { t: T.dropdown, q: 'New position', req: true, choices: [
        'Crew', 'Opener', 'Closer', 'Shift Lead', 'MIT', '2nd Assist', 'Lead Assist', 'GM',
        'Part-time to full-time', 'Full-time to part-time', 'Demotion (explain in notes)',
      ] },
      { t: T.text, q: 'New pay rate', req: true },
      { t: T.dropdown, q: 'Reason for new pay rate', req: false, choices: [
        'New Minimum Wage', 'Merit Increase', 'Cost-of-Living Adjustment', 'Base Wage',
        'Completion Increase', 'Equity Increase', 'Performance Based Increase',
        'New Position Increase', 'Increased Responsibility',
      ] },
      { t: T.email, q: 'Employee email', req: false },
      { t: T.para, q: 'Notes', req: false },
    ],
  },
  {
    key: 'termination-involuntary',
    env: 'GOOGLE_FORM_DHC_TERMINATION_INVOLUNTARY',
    title: 'Involuntary Termination',
    description: 'When the company ends an employee’s employment.',
    fields: [
      { t: T.text, q: "Who's submitting? (first and last name)", req: true },
      { t: T.text, q: 'Employee name (first and last)', req: true },
      { t: T.email, q: 'Employee email', req: false },
      { t: T.phone, q: 'Employee phone', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.dropdown, q: 'Reason for separation', req: false, choices: [
        'Attendance', 'Tardiness', 'Failure to report to work', 'Insubordination', 'Theft',
        'Misconduct', 'Never started', 'No Show', 'Poor performance',
        'Violation of company policy', 'Job abandonment',
      ] },
      { t: T.date, q: 'Date of separation', req: true },
      { t: T.text, q: 'Position (at time of termination)', req: true },
      { t: T.dropdown, q: 'Part-time or Full-time', req: true, choices: PART_FULL },
      { t: T.text, q: 'If previous warnings were issued, please state the dates', req: false },
      { t: T.date, q: 'Date of the last offense', req: true },
      { t: T.dropdown, q: 'How was the employee terminated?', req: false, choices: ['In-person', 'Over the Phone'] },
      { t: T.text, q: 'Who terminated the employee?', req: true },
      { t: T.radio, q: 'Eligible for rehire?', req: true, choices: YES_NO },
      { t: T.para, q: 'Please describe the events leading up to and the circumstances behind the termination, and any other notes regarding the employee', req: false },
    ],
  },
  {
    key: 'termination-voluntary',
    env: 'GOOGLE_FORM_DHC_TERMINATION_VOLUNTARY',
    title: 'Voluntary Termination',
    description: 'The employee chooses to end their own employment.',
    fields: [
      { t: T.text, q: 'Who is submitting this? First/Last name', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Employee legal first and last name', req: true },
      { t: T.email, q: 'Employee email', req: true },
      { t: T.phone, q: 'Employee phone number', req: true },
      { t: T.date, q: 'Date of separation', req: true },
      { t: T.dropdown, q: 'Part-time/Full-time?', req: false, choices: PART_FULL },
      { t: T.dropdown, q: 'Reason for separation?', req: false, choices: [
        'School', 'Another job', 'Job dissatisfaction', 'Medical reasons', 'Personal reasons', 'Relocation', 'Seasonal',
      ] },
      { t: T.dropdown, q: 'Did the employee submit a resignation notice, via the website or text/email?', req: true, choices: YES_NO },
    ],
  },
  {
    key: 'leave-of-absence',
    env: 'GOOGLE_FORM_DHC_LEAVE_OF_ABSENCE',
    title: 'Leave of Absence',
    description: 'This form is intended for employees who have requested a leave for 8 or more days.\n\nHuman resources will connect with the employee to facilitate the leave and request additional documentation if necessary.',
    fields: [
      { t: T.text, q: 'Who is submitting the form? First/Last name', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Employee legal first and last name', req: true },
      { t: T.email, q: 'Employee email', req: true },
      { t: T.phone, q: 'Employee phone', req: true },
      { t: T.date, q: 'Start date of leave requested', req: true },
      { t: T.date, q: 'End date of leave requested', req: true },
      { t: T.dropdown, q: 'Reason for leave of absence?', req: true, choices: [
        'Personal', 'Medical', 'Family', 'Military', 'School', 'Other',
      ] },
    ],
  },
  {
    key: 'background-check',
    env: 'GOOGLE_FORM_DHC_BACKGROUND_CHECK',
    title: 'Background Check',
    description: 'Request a background check for an employee.',
    fields: [
      { t: T.text, q: "Who's submitting? (first and last name)", req: true },
      { t: T.text, q: 'Employee name (first and last)', req: true },
      { t: T.dropdown, q: 'Store number', req: false, choices: STORES },
      { t: T.email, q: 'Employee email', req: true },
    ],
  },
  {
    key: 'personal-changes',
    env: 'GOOGLE_FORM_DHC_PERSONAL_CHANGES',
    title: 'Employee Personal Changes',
    description: 'Address, direct deposit or tax exemption changes.',
    fields: [
      { t: T.text, q: "Who's submitting? (first and last name)", req: true },
      { t: T.text, q: 'Employee name (first and last)', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.email, q: 'Employee email', req: true },
      { t: T.para, q: 'Explain changes', req: false },
      { t: T.checks, q: 'What has changed?', req: false, choices: ['Address', 'Direct Deposit', 'Tax Exemption'] },
    ],
  },
  {
    key: 'write-up',
    env: 'GOOGLE_FORM_DHC_WRITE_UP',
    title: 'Write-up',
    description: 'Record a write-up, with the signed written warning — both sides.',
    fields: [
      { t: T.text, q: 'Your first and last name', req: true },
      { t: T.text, q: "The employee's first/last name", req: true },
      // A typed-in answer on the old form; a pull-down here, like every other form.
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.date, q: 'Date of incident', req: true },
      { t: T.para, q: 'Describe the incident in detail', req: true },
      { t: T.upload, q: 'Signed written warning (both sides)', req: true },
    ],
  },
  {
    key: 'incident-report',
    env: 'GOOGLE_FORM_DHC_INCIDENT_REPORT',
    title: 'Incident Report',
    description: 'Report an injury at work.',
    fields: [
      { t: T.text, q: 'Who is filling this out?', req: true },
      { t: T.phone, q: 'Employee phone', req: true },
      { t: T.text, q: 'Employee name (first and last)', req: true },
      { t: T.time, q: 'Time of injury', req: true },
      { t: T.date, q: 'Date of injury', req: true },
      { t: T.text, q: 'Was the employee paid for the entire shift on the day of injury?', req: true },
      { t: T.dropdown, q: 'Store number', req: false, choices: STORES },
      { t: T.text, q: 'Body part injured?', req: true },
      { t: T.text, q: 'Were there any missed days of work?', req: true },
      { t: T.para, q: 'If the employee required medical attention, please provide the name and address of the medical provider', req: true },
      { t: T.para, q: 'Describe the injury: what was the employee doing that caused the injury?', req: true },
    ],
  },

  // ──────────────────────────── Requests ──────────────────────────
  {
    key: 'store-needs',
    env: 'GOOGLE_FORM_DHC_STORE_NEEDS',
    title: 'Store Needs',
    description: 'Anything the store needs.',
    fields: [
      { t: T.text, q: 'Your name (first and last)', req: true },
      { t: T.dropdown, q: 'Store number', req: false, choices: STORES },
      { t: T.para, q: 'Store needs? (BE SPECIFIC)', req: true },
      { t: T.text, q: 'Quantity', req: true },
    ],
  },
  {
    key: 'hiring-needs',
    env: 'GOOGLE_FORM_DHC_HIRING',
    title: 'Culture/Hiring Needs',
    description: 'What a store needs to hire or train.',
    fields: [
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'First/Last name', req: true },
      { t: T.email, q: 'Your email', req: true },
      { t: T.text, q: 'What is the pay range, excluding tips?', req: false },
      { t: T.text, q: 'What position are you hiring for?', req: false },
      { t: T.para, q: 'What is needed? (Note if there are any dates you cannot hold interviews)', req: true },
      { t: T.check, q: 'Did you add your availability into Harri?', req: true, choices: ['Yes'] },
    ],
  },
  {
    key: 'pto',
    env: 'GOOGLE_FORM_DHC_PTO',
    title: 'PTO Request',
    description: 'Multi-units, managers, lead assists.',
    fields: [
      { t: T.text, q: 'Your name (must be multi-unit)', req: true },
      { t: T.text, q: 'Employee name (first and last)', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Dates requested', req: true },
      { t: T.text, q: 'How many days of PTO requested?', req: true },
      { t: T.check, q: 'This has been approved by multi-unit and/or manager', req: true, choices: ['Yes'] },
    ],
  },
];

// Filled during a run: upload questions that need converting by hand.
var MANUAL_UPLOADS = [];

function createAllForms() {
  var folder = getOrCreateFolder_(FOLDER_NAME);
  var todo = FORMS.filter(function (f) {
    return ONLY_THESE.length === 0 || ONLY_THESE.indexOf(f.key) !== -1;
  });

  var results = [];
  var problems = [];

  todo.forEach(function (spec) {
    try {
      var form = FormApp.create(spec.title);
      form.setDescription(spec.description);
      form.setCollectEmail(true);          // who submitted — the old public forms could not tell
      form.setLimitOneResponsePerUser(false);
      form.setAllowResponseEdits(false);
      form.setProgressBar(false);

      try {
        form.setRequireLogin(true);        // Workspace-only; fails on a personal account
      } catch (e) {
        problems.push(spec.title + ': could not restrict to the domain (' + e.message + ')');
      }

      spec.fields.forEach(function (f) { addField_(form, f, spec); });

      DriveApp.getFileById(form.getId()).moveTo(folder);

      results.push({ env: spec.env, title: spec.title, url: form.getPublishedUrl() });
      Logger.log('built: ' + spec.title);
    } catch (e) {
      problems.push(spec.title + ': FAILED — ' + e.message);
    }
  });

  Logger.log('\n==================== COPY FROM HERE ====================');
  results.forEach(function (r) { Logger.log(r.env + '=' + r.url); });
  Logger.log('===================== TO HERE =========================\n');

  Logger.log('Built ' + results.length + ' of ' + todo.length + ' forms into Drive folder "' + FOLDER_NAME + '".');

  if (MANUAL_UPLOADS.length) {
    Logger.log('\nAdd these as File upload questions by hand (Apps Script cannot create them).');
    Logger.log('Open the form, add a File upload question with this title, then delete the text field:');
    MANUAL_UPLOADS.forEach(function (m) { Logger.log('  - ' + m); });
  }
  if (problems.length) {
    Logger.log('\nProblems:');
    problems.forEach(function (p) { Logger.log('  - ' + p); });
  }
}

function addField_(form, f, spec) {
  var item;
  if (f.t === T.text || f.t === T.phone) {
    item = form.addTextItem();
    if (f.validate) {
      item.setValidation(FormApp.createTextValidation()
        .setHelpText(f.validate.message)
        .requireTextMatchesPattern(f.validate.pattern)
        .build());
    }
  } else if (f.t === T.email) {
    item = form.addTextItem();
    item.setValidation(FormApp.createTextValidation()
      .setHelpText('Enter an email address.')
      .requireTextIsEmail()
      .build());
  } else if (f.t === T.para) {
    item = form.addParagraphTextItem();
  } else if (f.t === T.date) {
    item = form.addDateItem();
  } else if (f.t === T.time) {
    item = form.addTimeItem();
  } else if (f.t === T.dropdown) {
    item = form.addListItem().setChoiceValues(f.choices);
  } else if (f.t === T.radio) {
    item = form.addMultipleChoiceItem().setChoiceValues(f.choices);
  } else if (f.t === T.check || f.t === T.checks) {
    item = form.addCheckboxItem().setChoiceValues(f.choices);
  } else if (f.t === T.info) {
    item = form.addSectionHeaderItem();
  } else if (f.t === T.upload) {
    // Apps Script cannot create a file upload question (no addFileUploadItem).
    // Leave a clearly-labelled, optional text field and report it, so the
    // question is visible and convertible rather than silently missing. It is
    // never required here — nobody can attach a file to a text box.
    item = form.addParagraphTextItem();
    f = {
      q: f.q,
      help: (f.help ? f.help + ' ' : '') +
        'Attach the file by email for now — this question needs converting to a File upload in the Form editor.',
      req: false,
      wasRequired: f.req,
    };
    MANUAL_UPLOADS.push(spec.title + '  ->  "' + f.q + '"' +
      (f.wasRequired ? '  (required on the old site — tick Required after converting)' : ''));
  } else {
    return;
  }

  item.setTitle(f.q);
  if (f.help) item.setHelpText(f.help);
  if (f.req && item.setRequired) item.setRequired(true);
}

function getOrCreateFolder_(name) {
  var it = DriveApp.getFoldersByName(name);
  return it.hasNext() ? it.next() : DriveApp.createFolder(name);
}
