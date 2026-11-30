/**
 * Creates every PG1 intranet form in Google Forms, in one run.
 *
 * Fields are taken from the existing pg1restaurants.com forms, so nothing is
 * lost in the move. Each form is restricted to the PG1 Workspace domain and
 * records the submitter's address, which the old public Wix forms could not do.
 *
 * ONE THING THIS CANNOT DO: Apps Script's Forms service has no method for
 * adding a file upload question — Google's own documentation says to add that
 * type by hand in the Form editor. Those questions are created here as text
 * fields and listed at the end of the run so you know which ones to convert.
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

// Leave empty to build everything, or e.g. ['w2', 'resignation'] to rebuild some.
var ONLY_THESE = [];

var FOLDER_NAME = 'PG1 Intranet Forms';

var T = {
  text: 'text',
  para: 'para',
  date: 'date',
  choice: 'choice',
  upload: 'upload',
};

// Filled during a run: upload questions that need converting by hand.
var MANUAL_UPLOADS = [];

var FORMS = [
  {
    key: 'w2',
    env: 'GOOGLE_FORM_W2',
    title: 'W2 Request',
    description: 'Request a copy of your W2. Questions: hr@pg1restaurants.com',
    fields: [
      { t: T.text, q: 'First name', req: true },
      { t: T.text, q: 'Last name', req: true },
      { t: T.text, q: 'Email', req: true },
      { t: T.text, q: 'Phone', req: true },
      { t: T.text, q: 'Store number', req: true },
      { t: T.text, q: 'Store address', req: true },
      { t: T.text, q: 'Last 4 of your SSN', req: true, help: 'Last four digits only. Never enter your full Social Security number.' },
      { t: T.para, q: 'Additional info needed, including the year needed', req: true },
    ],
  },
  {
    key: 'direct-deposit',
    env: 'GOOGLE_FORM_DIRECT_DEPOSIT',
    title: 'Direct Deposit Change',
    description: 'You can also change your own bank details directly in Paychex Flex, which is faster.',
    fields: [
      { t: T.text, q: 'Store number', req: true },
      { t: T.text, q: 'Who is submitting? First/Last name', req: true },
      { t: T.text, q: 'Employee name: First/Last', req: true },
      { t: T.text, q: 'Last 4 of SSN', req: true },
      { t: T.text, q: 'Bank name', req: true },
      { t: T.text, q: 'Bank routing number', req: true },
      { t: T.text, q: 'Bank account number', req: true },
      { t: T.choice, q: 'Checking or savings account', req: true, choices: ['Checking', 'Savings'] },
      { t: T.choice, q: 'Authorization', req: true, choices: ['I authorize this change'],
        help: 'By submitting this form you hereby authorize the payroll system, on behalf of my employer PG1 Restaurants and its affiliates to initiate credit entries and to initiate, if necessary, debit entries and adjustments for any credit entries in error to my account or accounts listed below. I acknowledge that the origination of ACH transactions to my account must comply with the provisions of U.S. Law. I also agree to receive online paystubs. This authorization will remain in full force and effect until my EMPLOYER has received written notice from me of its termination and has had a reasonable opportunity to act on that notice.' },
    ],
  },
  {
    key: 'resignation',
    env: 'GOOGLE_FORM_RESIGNATION',
    title: 'Resignation Form',
    description: 'This must be submitted by the employee wishing to resign. Questions before or after resigning: HR on (820) 587-1126 or hr@pg1restaurants.com',
    fields: [
      { t: T.text, q: 'Employee First/Last name', req: true },
      { t: T.text, q: 'Employee phone', req: true },
      { t: T.text, q: 'Employee email', req: true },
      { t: T.para, q: 'Employee address for W2 mailing', req: true },
      { t: T.text, q: 'Store number', req: true },
      { t: T.date, q: "Today's date", req: true },
      { t: T.para, q: 'Reason for resignation', req: true },
      { t: T.date, q: 'Last date of work', req: true },
      { t: T.choice, q: 'Confirmation', req: true, choices: ['I confirm that my resignation is voluntary'] },
    ],
  },
  {
    key: 'new-hire',
    env: 'GOOGLE_FORM_NEW_HIRE',
    title: 'New Hire Submission',
    description: 'Submit a new hire to payroll. The employee must be moved to the hiring swim lane and added to Flex POS before submitting.',
    fields: [
      { t: T.text, q: 'Who is submitting: First/Last name', req: true },
      { t: T.text, q: 'Employee legal name: First/Last', req: true },
      { t: T.text, q: 'Employee email', req: true },
      { t: T.text, q: 'Primary store number', req: true },
      { t: T.text, q: 'Employee phone', req: true },
      { t: T.date, q: 'Start date', req: true },
      { t: T.choice, q: 'Part-time or full-time?', req: true, choices: ['Part-time', 'Full-time'] },
      { t: T.text, q: 'Position', req: true },
      { t: T.choice, q: 'Underage (14/15yo)?', req: true, choices: ['Yes', 'No'] },
      { t: T.text, q: 'Starting pay', req: true },
      { t: T.choice, q: 'Is this a rehire?', req: true, choices: ['Yes', 'No'] },
      { t: T.text, q: 'If a rehire, from which store?', req: false },
      { t: T.choice, q: 'If a rehire, have they been unemployed by PG1 for 3 or more months?', req: false, choices: ['Yes', 'No', 'N/A'],
        help: 'If longer than 3 months their direct deposit and tax paperwork needs to be resubmitted.' },
      { t: T.choice, q: 'Has the employee been moved to the hiring swim lane and added to Flex POS prior to submitting this?', req: true, choices: ['Yes', 'No'] },
      { t: T.text, q: 'Were they referred? If so, by who? (n/a if not applicable)', req: false },
      { t: T.choice, q: 'Has this person worked for PG1 in the past 3 months?', req: true, choices: ['Yes', 'No'] },
      { t: T.para, q: 'Notes', req: false },
    ],
  },
  {
    key: 'promotion',
    env: 'GOOGLE_FORM_PROMOTION',
    title: 'Raise, Promotion or Change Request',
    description: 'Submitted by a Director of Operations. Review the role qualifications first — team members must meet the required training, performance and leadership standards.',
    fields: [
      { t: T.text, q: 'Who is submitting this? First/Last name', req: true, help: 'Director of Operations must be the submitter.' },
      { t: T.text, q: "Your VP's email address", req: true },
      { t: T.text, q: 'Employee name: First/Last', req: true },
      { t: T.text, q: 'Employee email', req: true },
      { t: T.text, q: 'Current store number', req: true },
      { t: T.text, q: 'Current position', req: true },
      { t: T.text, q: 'New position', req: true },
      { t: T.text, q: 'Current pay rate', req: true },
      { t: T.text, q: 'New pay rate', req: true },
      { t: T.date, q: 'Effective date', req: true },
      { t: T.para, q: 'Reason for the change', req: false },
    ],
  },
  {
    key: 'store-needs',
    env: 'GOOGLE_FORM_STORE_NEEDS',
    title: 'Store Needs Request',
    description: 'Uniforms, deposit slips, store extras and marketing materials.',
    fields: [
      { t: T.text, q: 'Store number', req: true },
      { t: T.text, q: 'First/Last name', req: true },
      { t: T.para, q: 'Items needed (BE SPECIFIC)', req: true },
      { t: T.text, q: 'Quantity', req: true },
      { t: T.text, q: 'Your email', req: false },
    ],
  },
  {
    key: 'credits',
    env: 'GOOGLE_FORM_CREDITS',
    title: 'Supplier Credit Request',
    description: 'Submit images of the full box, defect, distributor label and product label. Missing an item? Attach the invoice showing it missing. Remaining photos go to your VP.',
    fields: [
      { t: T.text, q: 'Store number', req: true },
      { t: T.text, q: 'First/Last name', req: true },
      { t: T.text, q: 'Your email', req: true },
      { t: T.text, q: 'Supplier', req: true },
      { t: T.text, q: 'Invoice number', req: true },
      { t: T.text, q: 'Account number', req: true },
      { t: T.para, q: 'Reason for credit', req: true },
      { t: T.text, q: 'Item # / SUP #', req: true },
      { t: T.text, q: 'What is the item?', req: true },
      { t: T.date, q: 'When did you receive this order?', req: true },
      { t: T.upload, q: 'Picture of the yellow label', req: false },
      { t: T.text, q: 'Number of cases', req: true },
      { t: T.upload, q: 'Picture of the white label', req: false },
      { t: T.text, q: 'US Foods only: customer number', req: false },
      { t: T.text, q: 'Your VP email', req: true, help: 'NC — Neal. TN — Dom. VA, MD & AL — Delvin. Huntsville — Adam & Matea.' },
    ],
  },
  {
    key: 'pto',
    env: 'GOOGLE_FORM_PTO',
    title: 'PTO Request',
    description: 'Multi-units, managers and lead assists. Must already be approved by your manager and/or DO before submitting.',
    fields: [
      { t: T.text, q: 'Store number', req: true },
      { t: T.text, q: 'Your First/Last name', req: true, help: 'Must be the multi-unit who submits.' },
      { t: T.text, q: 'Employee First/Last name', req: true },
      { t: T.text, q: 'Dates requested', req: true },
      { t: T.text, q: 'How many days PTO requested?', req: true },
      { t: T.choice, q: 'This has already been approved by my manager and/or my DO', req: true, choices: ['Yes'] },
    ],
  },
  {
    key: 'marketing',
    env: 'GOOGLE_FORM_MARKETING',
    title: 'Marketing & Community Opportunity',
    description: 'Community opportunities and donation requests. Email supporting paperwork to catering@pg1restaurants.com',
    fields: [
      { t: T.text, q: 'Store number', req: true },
      { t: T.text, q: 'Your First/Last name', req: true },
      { t: T.text, q: 'Date of event(s)', req: false },
      { t: T.text, q: 'Director of Ops email', req: true },
      { t: T.choice, q: 'Community opportunity or donation request', req: true, choices: ['Community opportunity', 'Donation request'] },
      { t: T.para, q: 'What is your suggestion?', req: true },
    ],
  },
  {
    key: 'spirit-night',
    env: 'GOOGLE_FORM_SPIRIT_NIGHT',
    title: 'Spirit Night & Fundraiser Request',
    description: 'Poster requests, fundraiser requests and check requests.',
    fields: [
      { t: T.choice, q: 'What are you requesting?', req: true, choices: ['Spirit night poster', 'Fundraiser', 'Spirit night / fundraiser check'] },
      { t: T.text, q: 'Store number', req: true },
      { t: T.text, q: 'Your First/Last name', req: true },
      { t: T.text, q: 'Organization', req: true },
      { t: T.text, q: 'Date of spirit night or fundraiser', req: false },
      { t: T.text, q: 'Time (all day, 4-8, etc.)', req: false },
      { t: T.text, q: 'Percentage', req: false },
      { t: T.text, q: 'Organization contact email', req: false },
      { t: T.text, q: 'How many coupons?', req: false },
      { t: T.upload, q: 'Organization logo', req: false },
      { t: T.text, q: 'Check request: amount earned', req: false },
      { t: T.text, q: 'Check request: check made out to', req: false },
      { t: T.para, q: 'Check request: address of organization', req: false, help: 'Only add if you have verified this address with the organization.' },
      { t: T.text, q: 'Your Director of Ops email', req: true },
    ],
  },
  {
    key: 'culture-training',
    env: 'GOOGLE_FORM_CULTURE',
    title: 'Culture & Training Needs',
    description: "14' sessions, classroom sessions, manager training and ServSafe certs.",
    fields: [
      { t: T.text, q: 'Store number', req: true },
      { t: T.text, q: 'Your First/Last name', req: true },
      { t: T.text, q: 'Your email', req: true },
      { t: T.text, q: 'Your Director of Ops email', req: true },
      { t: T.para, q: 'What is being requested?', req: true },
    ],
  },
  {
    key: 'hiring-needs',
    env: 'GOOGLE_FORM_HIRING',
    title: 'Hiring Needs',
    description: 'Directors of Operations and VPs only. Operators should raise hiring needs with their DO.',
    fields: [
      { t: T.text, q: 'Your name', req: true },
      { t: T.text, q: 'Store number', req: true },
      { t: T.text, q: 'Your email', req: true },
      { t: T.text, q: 'Position needed', req: true },
      { t: T.text, q: 'Desired pay rate range', req: true },
      { t: T.para, q: 'What is needed, any notes for LD, etc.', req: true },
      { t: T.choice, q: 'Was interview availability put into Harri?', req: true, choices: ['Yes', 'No'] },
    ],
  },
  {
    key: 'tax-exempt',
    env: 'GOOGLE_FORM_TAX_EXEMPT',
    title: 'Catering Tax Exempt Form',
    description: 'More than 2 pages? Email it to andrea@pg1restaurants.com instead.',
    fields: [
      { t: T.text, q: 'Store number', req: true },
      { t: T.text, q: 'First/Last name', req: true },
      { t: T.upload, q: 'Tax exempt form', req: false },
      { t: T.upload, q: 'Tax exempt form (page 2)', req: false },
    ],
  },
];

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

      spec.fields.forEach(function (f) { addField_(form, f, spec, problems); });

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

function addField_(form, f, spec, problems) {
  var item;
  if (f.t === T.text) {
    item = form.addTextItem();
  } else if (f.t === T.para) {
    item = form.addParagraphTextItem();
  } else if (f.t === T.date) {
    item = form.addDateItem();
  } else if (f.t === T.choice) {
    item = form.addMultipleChoiceItem().setChoiceValues(f.choices);
  } else if (f.t === T.upload) {
    // Apps Script cannot create a file upload question (no addFileUploadItem).
    // Leave a clearly-labelled text field and report it, so the question is
    // visible and convertible rather than silently missing.
    item = form.addParagraphTextItem();
    f.help = (f.help ? f.help + ' ' : '') +
      'Attach the file by email for now — this question needs converting to a File upload in the Form editor.';
    MANUAL_UPLOADS.push(spec.title + '  ->  "' + f.q + '"');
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
