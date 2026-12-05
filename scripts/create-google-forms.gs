/**
 * Creates every Jersey Mike's & MÓGŪ intranet form in Google Forms, in one run.
 *
 * Fields are taken from the forms on the old pg1restaurants.com Jersey Mike's
 * pages (Crew menu, HR Center and Requests, Dec 2026) — same questions, same
 * order, same required flags, and every dropdown with the same options — so
 * nothing is lost in the move. Each form is restricted to the PG1 Workspace
 * domain and records the submitter's address, which the old public Wix forms
 * could not do.
 *
 * MÓGŪ uses exactly the same forms as Jersey Mike's, so there is one set.
 * When another brand gets its own forms, give it its own script and prefix its
 * variable names (e.g. GOOGLE_FORM_DHC_W2).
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

var FOLDER_NAME = "PG1 Forms — Jersey Mike's & MÓGŪ";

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
 * The store pull-down, exactly as the old forms listed it (66 stores, same
 * order). Only the punctuation is made consistent, and the two entries that
 * were missing a state have one — these labels end up in Sheets, where
 * consistent text sorts and filters properly.
 */
var STORES = [
  '6030 - Mt Vernon, VA',
  '6034 - Stafford, VA',
  '6041 - Kingstowne, VA',
  '6046 - 5th St., VA',
  '6048 - Pantops, VA',
  '6049 - Dunn Loring Vienna Metro, VA',
  '6050 - Woodbridge, VA',
  '6054 - King George, VA',
  '6058 - Harrisonburg, VA',
  '6059 - Blacksburg, VA',
  '6060 - Ravensworth, VA',
  '6075 - Danville, VA',
  '6077 - Falls Church, VA',
  '6078 - Waynesboro, VA',
  '6085 - Christiansburg, VA',
  '6090 - Staunton, VA',
  '6096 - Salem, VA',
  '6098 - Martinsville, VA',
  '6099 - Duke Street, VA',
  '6106 - Lexington, VA',
  '6107 - Annandale, VA',
  '6112 - Farmville, VA',
  '6113 - Wytheville, VA',
  '6119 - South Boston, VA',
  '6120 - Bluefield, VA',
  '6122 - Barboursville, VA',
  '6123 - Falls Church, VA',
  '3027 - University, NC',
  '3053 - Cloverdale, NC',
  '3057 - Gastonia, NC',
  '3062 - Univ WS, NC',
  '3066 - Copperfield, NC',
  '3122 - Denver, NC',
  '3128 - Afton Ridge, NC',
  '3156 - Creekshire, NC',
  '3158 - Salisbury, NC',
  '3216 - Mount Airy, NC',
  '3234 - Lexington, NC',
  '3236 - Albemarle, NC',
  '3237 - Thomasville, NC',
  '3246 - Pfafftown, NC',
  '3248 - Forest City, NC',
  '3258 - Elkin, NC',
  "3271 - Peter's Creek, NC",
  '3273 - King, NC',
  '3277 - Asheboro, NC',
  '3280 - Kannapolis, NC',
  '4043 - Gunbarrel, TN',
  '4049 - Hixson, TN',
  '4051 - Cleveland, TN',
  '4056 - Ooltewah, TN',
  '4086 - East Ridge, TN',
  '5074 - Fort O, GA',
  '12015 - Cullman, AL',
  '12017 - Gadsden, AL',
  '12035 - Scottsboro, AL',
  '12041 - Albertville, AL',
  '12042 - Huntsville, AL',
  '12043 - Huntsville, AL',
  '28023 - La Plata, MD',
  '28025 - Dunkirk, MD',
  '28032 - Waldorf, MD',
  '28035 - Clinton, MD',
  '28042 - Edgewater, MD',
  '28050 - Prince Frederick, MD',
  '28069 - Lexington Park, MD',
];

var PART_FULL = ['Part-time', 'Full-time'];
var YES_NO = ['Yes', 'No'];

var POSITION_AT_TERMINATION = [
  'Crew',
  'Shift Leader',
  'OIT',
  'Assistant Store Operator',
  'Lead Assistant Store Operator',
  'Operator',
  'Director of Operations',
];

// Short-answer checks, so a full SSN or a mistyped routing number never lands.
var LAST4 = { pattern: '^[0-9]{4}$', message: 'Enter exactly 4 digits — never your full SSN.' };
var ROUTING = { pattern: '^[0-9]{9}$', message: 'Routing numbers are 9 digits.' };

var FORMS = [
  // ───────────────────────────── Crew ─────────────────────────────
  {
    key: 'w2',
    env: 'GOOGLE_FORM_W2',
    title: 'W2 Request',
    description: 'Do you need a copy of your W2? Request it here. Questions: hr@pg1restaurants.com',
    fields: [
      { t: T.text, q: 'First name', req: true },
      { t: T.text, q: 'Last name', req: true },
      { t: T.email, q: 'Email', req: true },
      { t: T.phone, q: 'Phone', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Store address', req: true },
      { t: T.text, q: 'Last 4 of your SSN', req: true, validate: LAST4,
        help: 'Last four digits only. Never enter your full Social Security number.' },
      { t: T.para, q: 'Additional info needed, including the year needed', req: true },
    ],
  },
  {
    key: 'direct-deposit',
    env: 'GOOGLE_FORM_DIRECT_DEPOSIT',
    title: 'Direct Deposit Change',
    description: 'You can also change your own bank details directly in Paychex Flex, which is faster.',
    fields: [
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Who is submitting? First/Last name', req: true },
      { t: T.text, q: 'Employee name: First/Last', req: true },
      { t: T.text, q: 'Last 4 of SSN', req: true, validate: LAST4 },
      { t: T.text, q: 'Bank name', req: true },
      { t: T.text, q: 'Bank routing number', req: true, validate: ROUTING },
      { t: T.text, q: 'Bank account number', req: true },
      { t: T.dropdown, q: 'Checking or savings account', req: true, choices: ['Checking', 'Savings'] },
      { t: T.check, q: 'Authorization', req: true, choices: ['I authorize this change'],
        help: 'By submitting this form you hereby authorize the payroll system, on behalf of my employer PG1 Restaurants and its affiliates to initiate credit entries and to initiate, if necessary, debit entries and adjustments for any credit entries in error to my account or accounts listed below. I acknowledge that the origination of ACH transactions to my account must comply with the provisions of U.S. Law. I also agree to receive online paystubs. This authorization will remain in full force and effect until my EMPLOYER has received written notice from me of its termination and has had a reasonable opportunity to act on that notice.' },
    ],
  },
  {
    key: 'resignation',
    env: 'GOOGLE_FORM_RESIGNATION',
    title: 'Resignation Form',
    description: 'This must be submitted by the employee wishing to resign.',
    fields: [
      { t: T.text, q: 'Employee First/Last name', req: true },
      { t: T.phone, q: 'Employee phone', req: true },
      { t: T.email, q: 'Employee email', req: true },
      { t: T.para, q: 'Employee address for W2 mailing', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.date, q: "Today's date", req: true },
      { t: T.para, q: 'Reason for resignation', req: true },
      { t: T.date, q: 'Last date of work', req: true },
      { t: T.check, q: 'Confirmation', req: true, choices: ['I confirm that my resignation is voluntary'],
        help: 'I understand that if I have questions or concerns prior to or after my resigning, I can talk to Human Resources by calling (820) 587-1126 or emailing hr@pg1restaurants.com' },
    ],
  },

  // ─────────────────────────── HR Center ──────────────────────────
  {
    key: 'new-hire',
    env: 'GOOGLE_FORM_NEW_HIRE',
    title: 'New Hire',
    description: 'Add the employee to Harri and Flex first, then submit them here.',
    fields: [
      { t: T.text, q: 'Who is submitting: First/Last name', req: true },
      { t: T.text, q: 'Employee legal name: First/Last', req: true },
      { t: T.email, q: 'Employee email', req: true },
      { t: T.dropdown, q: 'Primary store number', req: true, choices: STORES },
      { t: T.phone, q: 'Employee phone', req: true },
      { t: T.date, q: 'Start date', req: true },
      { t: T.dropdown, q: 'Part-time/Full-time?', req: true, choices: PART_FULL },
      { t: T.dropdown, q: 'Position', req: true, choices: ['Crew', 'Shift Lead', 'OIT'] },
      { t: T.dropdown, q: 'Underage (14/15yo)?', req: true, choices: ['Yes', 'No, 16+'] },
      { t: T.text, q: 'Starting pay', req: true },
      { t: T.dropdown, q: 'Is this a rehire?', req: true, choices: YES_NO },
      // The old form's list here was a stale 44-store subset (no Maryland
      // stores at all); every store is listed so any rehire can be recorded.
      { t: T.dropdown, q: 'If it is a rehire, from which store?', req: false, choices: STORES },
      { t: T.check, q: 'If this is a rehire, have they been unemployed by PG1 for 3 or more months?', req: false, choices: ['Yes'],
        help: 'If longer than 3 months their direct deposit and tax paperwork needs to be resubmitted.' },
      { t: T.check, q: 'Has the employee been moved to the hiring swim lane and added to Flex POS prior to submitting this?', req: true, choices: ['Yes'] },
      { t: T.text, q: 'Were they referred? If so, by who? (n/a if not applicable)', req: false },
      { t: T.dropdown, q: 'Has this person worked for PG1 in the past 3 months?', req: true, choices: YES_NO },
      { t: T.para, q: 'Notes', req: false },
    ],
  },
  {
    key: 'promotion',
    env: 'GOOGLE_FORM_PROMOTION',
    title: 'Raises/Promotions/Changes',
    description: 'Before submitting a promotion request, please review the qualifications: https://docs.google.com/document/d/1Cra2bQBXF1OAr-oHPtjBMKysXP2bV2jBfTwzONZt9t8/edit\n\nTeam members must meet the required training, performance, and leadership standards for each role.',
    fields: [
      { t: T.text, q: 'Who is submitting this? First/Last name', req: true, help: 'The Director of Operations must be the submitter.' },
      { t: T.email, q: "Your VP's email address", req: true },
      { t: T.text, q: 'Employee name: First/Last', req: true },
      { t: T.email, q: 'Employee email', req: true },
      { t: T.dropdown, q: 'Current store number', req: true, choices: STORES },
      { t: T.dropdown, q: 'New position', req: true, choices: [
        'Crew', 'Opener', 'Closer', 'Shift Lead', 'OIT', 'Assistant Store Operator',
        'Lead Assistant Store Operator', 'Operator', 'Executive Team',
        'Part-time to Full-time', 'Full-time to Part-time', 'Demotion *explain in notes',
      ] },
      { t: T.text, q: 'New pay rate', req: true },
      { t: T.dropdown, q: 'Reason for new pay rate', req: true, choices: [
        'New State Minimum Wage', 'Merit Increase', 'Cost-of-Living Adjustment', 'Base Wage',
        'Completion Increase', 'Equity Increase', 'Performance Based Increase',
        'New Position Increase', 'Increased Responsibility', 'No Change',
      ] },
      { t: T.date, q: 'Effective date', req: true },
      { t: T.dropdown, q: 'Part-time or Full-time?', req: true, choices: PART_FULL },
      { t: T.check, q: 'Did the employee complete the harassment training on Harri?', req: true, choices: ['Yes'] },
      { t: T.para, q: 'Notes', req: false },
    ],
  },
  {
    key: 'termination-involuntary',
    env: 'GOOGLE_FORM_TERMINATION_INVOLUNTARY',
    title: 'Involuntary Termination',
    description: 'Terminate the employee in Harri and Flex first, then submit this form.',
    fields: [
      { t: T.text, q: 'Who is submitting this? First/Last', req: true },
      { t: T.text, q: 'Employee legal name: First/Last', req: true },
      { t: T.email, q: 'Employee email', req: false },
      { t: T.dropdown, q: 'Reason for separation', req: true, choices: [
        'Attendance', 'Tardiness', 'Failure to report to work', 'Insubordination', 'Theft',
        'Misconduct', 'Never started', 'No Show', 'Poor performance',
        'Violation of company policy', 'Job abandonment',
      ] },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.dropdown, q: 'Position at time of termination', req: false, choices: POSITION_AT_TERMINATION },
      { t: T.date, q: 'Date of separation', req: true },
      { t: T.text, q: 'If previous warnings were issued, please state the dates', req: false },
      { t: T.dropdown, q: 'Part-time or Full-time?', req: true, choices: PART_FULL },
      { t: T.dropdown, q: 'How was the employee terminated?', req: false, choices: ['In-person', 'Over the Phone'] },
      { t: T.date, q: 'Date of the last offense', req: false },
      { t: T.text, q: 'Who terminated the employee?', req: true },
      { t: T.radio, q: 'Eligible for rehire?', req: true, choices: YES_NO },
      { t: T.email, q: "Your VP's email", req: true },
      { t: T.para, q: 'Please describe the events leading up to and the circumstances behind the termination, and any other notes regarding the employee', req: true },
    ],
  },
  {
    key: 'termination-voluntary',
    env: 'GOOGLE_FORM_TERMINATION_VOLUNTARY',
    title: 'Voluntary Termination',
    description: 'The employee chooses to end their own employment. Terminate them in Harri and Flex first, then submit this form.',
    fields: [
      { t: T.text, q: 'Who is submitting this? First/Last name', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Employee legal first and last name', req: true },
      { t: T.email, q: 'Employee email', req: false },
      { t: T.email, q: "Your VP's email", req: true },
      { t: T.dropdown, q: 'Position at time of termination', req: false, choices: POSITION_AT_TERMINATION },
      { t: T.dropdown, q: 'Part-time/Full-time?', req: true, choices: PART_FULL },
      { t: T.date, q: 'Date of separation', req: true },
      { t: T.dropdown, q: 'Reason for separation?', req: true, choices: [
        'School', 'Another job', 'Medical reasons', 'Personal reasons', 'Relocation', 'Seasonal', 'Never Started',
      ] },
      { t: T.dropdown, q: 'Did the employee submit a resignation notice, via the website or text/email?', req: true, choices: YES_NO },
    ],
  },
  {
    key: 'leave-of-absence',
    env: 'GOOGLE_FORM_LEAVE_OF_ABSENCE',
    title: 'Leave of Absence',
    description: 'This form is intended for employees who have requested a leave for 8 or more days.\n\nHuman Resources will connect with the employee to facilitate the leave and request additional documentation if necessary.',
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
    key: 'shared-employee',
    env: 'GOOGLE_FORM_SHARED_EMPLOYEE',
    title: 'Shared Employees',
    description: 'Minor employees are not permitted to be shared.',
    fields: [
      { t: T.text, q: 'Who is submitting? First/Last', req: true },
      { t: T.text, q: 'Employee name: First/Last', req: true },
      { t: T.email, q: "Your VP's email (Neal, Delvin, Dom, Adam, or Matea)", req: true },
      { t: T.dropdown, q: 'Shared store number', req: true, choices: STORES },
      { t: T.dropdown, q: 'Home store number', req: true, choices: STORES },
      { t: T.date, q: 'Start date of share', req: true },
      { t: T.date, q: 'End date of share', req: false },
      { t: T.text, q: 'Pay rate in shared store', req: true },
      { t: T.para, q: 'Notes', req: false },
    ],
  },
  {
    key: 'background-check',
    env: 'GOOGLE_FORM_BACKGROUND_CHECK',
    title: 'Background Check',
    description: 'Request a background check for an employee.',
    fields: [
      { t: T.text, q: 'Who is submitting this? First/Last', req: true },
      // The old form labelled this "Employee Email: First/Last" by mistake.
      { t: T.text, q: 'Employee name: First/Last', req: true },
      { t: T.email, q: 'Employee email', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
    ],
  },
  {
    key: 'employment-verification',
    env: 'GOOGLE_FORM_EMPLOYMENT_VERIFICATION',
    title: 'Employment Verification',
    description: 'Someone outside PG1 needs an employee’s employment verified.',
    fields: [
      { t: T.text, q: 'Who is submitting this? First/Last name', req: true },
      { t: T.text, q: 'Employee name: First/Last', req: true },
      { t: T.email, q: "Person requesting's email", req: false },
      { t: T.phone, q: "Person requesting's phone number", req: false },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
    ],
  },
  {
    key: 'personal-changes',
    env: 'GOOGLE_FORM_PERSONAL_CHANGES',
    title: 'Employee Personal Changes',
    description: 'Address, tax exemption or direct deposit changes.',
    fields: [
      { t: T.text, q: 'Who is submitting this? First/Last name', req: true },
      { t: T.text, q: 'Employee name: First/Last', req: true },
      { t: T.email, q: 'Employee email', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.checks, q: 'What has changed?', req: true, choices: ['Address', 'Tax Exemption', 'Direct Deposit'] },
      { t: T.para, q: 'Explain the changes', req: false,
        help: 'If a photo is needed to process the change, also email it to hr@pg1restaurants.com' },
    ],
  },
  {
    key: 'retropay',
    env: 'GOOGLE_FORM_RETROPAY',
    title: 'Retropay',
    description: 'Missed paychecks need to be texted or called in to Mookie immediately.',
    fields: [
      { t: T.text, q: 'Who is submitting this? First/Last name', req: true },
      { t: T.text, q: 'Employee name: First/Last', req: true },
      { t: T.email, q: 'Employee email', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.para, q: 'What is the payroll issue?', req: true },
    ],
  },
  {
    key: 'incident-report',
    env: 'GOOGLE_FORM_INCIDENT_REPORT',
    title: 'Incident/Injury Report',
    description: 'Report an injury at work.',
    fields: [
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Who is submitting this? First/Last name', req: true },
      { t: T.text, q: 'Employee name: First/Last', req: true },
      { t: T.phone, q: 'Employee phone number', req: true },
      { t: T.date, q: 'Date of incident', req: true },
      { t: T.time, q: 'Time of incident', req: true },
      { t: T.para, q: 'Description of injury: what was the employee doing that caused the injury?', req: true },
      { t: T.text, q: 'Body part injured?', req: true },
      { t: T.text, q: 'Was the employee paid for the entire shift on the day of injury?', req: true },
      { t: T.text, q: 'Were there any missed days of work?', req: true },
      { t: T.para, q: 'If the employee required medical attention, please provide the name and address of the medical provider', req: true },
    ],
  },
  {
    key: 'write-up',
    env: 'GOOGLE_FORM_WRITE_UP',
    title: 'Write-up',
    description: 'Large or small incidents can be submitted here so HR can track.',
    fields: [
      { t: T.text, q: 'Your First/Last name', req: true },
      { t: T.text, q: 'Employee First/Last name', req: true },
      { t: T.dropdown, q: 'Store number', req: false, choices: STORES },
      { t: T.date, q: 'Date of incident', req: true },
      { t: T.para, q: 'Describe in detail the write-up incident', req: true },
      { t: T.upload, q: 'Incident form', req: true },
      { t: T.upload, q: 'Incident form (page 2)', req: true },
    ],
  },

  // ──────────────────────────── Requests ──────────────────────────
  {
    key: 'store-needs',
    env: 'GOOGLE_FORM_STORE_NEEDS',
    title: 'Store Needs',
    description: 'Uniforms, deposit slips, store extras and marketing materials.',
    fields: [
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'First/Last name', req: true },
      { t: T.para, q: 'Items needed? (BE SPECIFIC)', req: true },
      { t: T.text, q: 'Quantity', req: true },
      { t: T.email, q: 'Your email', req: false },
    ],
  },
  {
    key: 'credits',
    env: 'GOOGLE_FORM_CREDITS',
    title: 'Credits',
    description: 'Please submit all images/videos to credits@pg1restaurants.com — they must include the full box, defect, distributor label and product label. If you are missing an item, send a copy of the invoice to show it is missing.',
    fields: [
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'First/Last name', req: true },
      { t: T.email, q: 'Your email', req: true },
      { t: T.dropdown, q: 'Supplier', req: true, choices: ['Sysco', 'US Foods', 'PFG'] },
      { t: T.text, q: 'Invoice number', req: true },
      { t: T.text, q: 'Account number', req: true },
      { t: T.para, q: 'Reason for credit', req: true },
      { t: T.text, q: 'Item # / SUP #', req: true },
      { t: T.text, q: 'What is the item?', req: true, help: 'Example: Case of Turkey' },
      { t: T.date, q: 'When did you receive this order?', req: true },
      { t: T.upload, q: 'Picture of the yellow label', req: false },
      { t: T.text, q: 'Number of cases?', req: true },
      { t: T.upload, q: 'Picture of the white label', req: false },
      { t: T.text, q: 'US Foods only: customer number', req: false },
      { t: T.info, q: "Don't forget to send the remaining pictures to your VP",
        help: 'Full box, defect — or if you are missing an item, a copy of the invoice showing it is missing.' },
      { t: T.email, q: 'Your VP email', req: true, help: 'NC — Neal. TN — Dom. VA, MD & AL — Delvin. Huntsville — Adam & Matea.' },
    ],
  },
  {
    key: 'marketing',
    env: 'GOOGLE_FORM_MARKETING',
    title: 'Marketing Opportunities',
    description: 'Please email any supporting paperwork to catering@pg1restaurants.com',
    fields: [
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Your First/Last name', req: true },
      { t: T.text, q: 'Date of event(s)', req: false },
      { t: T.email, q: 'Director of Ops email', req: true },
      { t: T.dropdown, q: 'Community opportunity or donation request', req: true, choices: ['Community Opportunity', 'Donation Request'] },
      { t: T.para, q: 'What is your suggestion?', req: true },
    ],
  },
  {
    key: 'culture-training',
    env: 'GOOGLE_FORM_CULTURE',
    title: 'Culture/Training Needs',
    description: "14' sessions or classroom sessions",
    fields: [
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Your First/Last name', req: true },
      { t: T.email, q: 'Your email', req: true },
      { t: T.email, q: 'Your Dir. of Ops email', req: true },
      { t: T.para, q: 'What is being requested?', req: true },
    ],
  },
  {
    key: 'pto',
    env: 'GOOGLE_FORM_PTO',
    title: 'PTO Request',
    description: 'Multi-units, managers, lead assists.',
    fields: [
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Your First/Last name', req: true, help: 'Must be the multi-unit who submits.' },
      { t: T.text, q: 'Employee First/Last name', req: true },
      { t: T.text, q: 'Dates requested', req: true },
      { t: T.text, q: 'How many days PTO requested?', req: true },
      { t: T.check, q: 'This has already been approved by my manager and/or my DO', req: true, choices: ['Yes'],
        help: 'This is required before submitting.' },
    ],
  },
  {
    key: 'spirit-night',
    env: 'GOOGLE_FORM_SPIRIT_NIGHT',
    title: 'Spirit Night Poster Request',
    description: 'Request a poster for an upcoming spirit night.',
    fields: [
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Your First/Last name', req: true },
      { t: T.date, q: 'Date of spirit night', req: true },
      { t: T.text, q: 'Organization', req: true },
      { t: T.text, q: 'Time (all day, 4-8, etc.)', req: true },
      { t: T.text, q: 'Percentage', req: true },
    ],
  },
  {
    key: 'fundraiser',
    env: 'GOOGLE_FORM_FUNDRAISER',
    title: 'Fundraiser Request',
    description: 'Request a fundraiser.',
    fields: [
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'Your First/Last name', req: true },
      { t: T.text, q: 'Organization', req: true },
      { t: T.date, q: 'Date of fundraiser', req: true },
      { t: T.email, q: 'Organization contact email', req: true },
      { t: T.text, q: 'How many coupons?', req: true },
      { t: T.upload, q: 'Organization logo', req: false },
    ],
  },
  {
    key: 'fundraiser-check',
    env: 'GOOGLE_FORM_FUNDRAISER_CHECK',
    title: 'Spirit Night/Fundraiser Check Request',
    description: 'Request the check for money earned at a spirit night or fundraiser.',
    fields: [
      { t: T.dropdown, q: 'Store number', req: false, choices: STORES },
      { t: T.text, q: 'Your First/Last name', req: true },
      { t: T.text, q: 'Amount earned?', req: true },
      { t: T.text, q: 'Check made out to', req: true },
      { t: T.email, q: 'Your Dir. of Ops email', req: true },
      { t: T.para, q: 'Address of organization', req: false,
        help: 'ONLY add this if you have verified the address with the organization.' },
    ],
  },
  {
    key: 'tax-exempt',
    env: 'GOOGLE_FORM_TAX_EXEMPT',
    title: 'Tax Exempt',
    // The old page gave andrea@pg1restuarants.com — misspelt, so it bounced.
    description: 'Catering tax exempt forms need to be submitted here. If it is more than 2 pages, please email it to andrea@pg1restaurants.com',
    fields: [
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.text, q: 'First/Last name', req: true },
      { t: T.upload, q: 'Tax exempt form', req: false },
      { t: T.upload, q: 'Tax exempt form (page 2)', req: false },
    ],
  },
  {
    key: 'hiring-needs',
    env: 'GOOGLE_FORM_HIRING',
    title: 'Hiring Needs',
    description: 'Dir. of Operations or VPs only permitted to fill this out. If as an operator you need new hires, please make your DO aware and they will assist.',
    fields: [
      { t: T.text, q: 'Your name', req: true },
      { t: T.dropdown, q: 'Store number', req: true, choices: STORES },
      { t: T.email, q: 'Your email', req: true },
      { t: T.text, q: 'Position needed', req: true },
      { t: T.text, q: 'Desired pay rate range', req: true },
      { t: T.para, q: 'What is needed, any notes for LD, etc.', req: true },
      { t: T.check, q: 'Was interview availability put into Harri?', req: true, choices: ['Yes'] },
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
