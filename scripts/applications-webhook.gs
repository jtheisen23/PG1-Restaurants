/**
 * PG1 Restaurants — job applications endpoint.
 *
 * Receives applications from pg1restaurants.com/careers/apply, appends each
 * one to a Google Sheet, and emails the hiring inbox.
 *
 * SETUP (once)
 *   1. script.google.com -> New project. Paste this file in. Name it
 *      "PG1 Applications".
 *   2. Run setup(). Approve the permissions prompt. It creates the Sheet,
 *      generates a shared secret, and logs both (View -> Logs).
 *   3. Deploy -> New deployment -> type "Web app".
 *        Execute as:        Me
 *        Who has access:    Anyone
 *      "Anyone" is required — the website calls this without a Google login.
 *      The secret from step 2 is what actually protects it.
 *   4. Copy the /exec URL. In Vercel, set for production + preview:
 *        APPLICATIONS_WEBHOOK_URL     = the /exec URL
 *        APPLICATIONS_WEBHOOK_SECRET  = the secret from step 2
 *   5. Redeploy the site, then send a test application through the form.
 *
 * CHANGING THE NOTIFY ADDRESS
 *   Edit NOTIFY_EMAIL below, save, then Deploy -> Manage deployments ->
 *   edit -> Version "New version". Editing alone does not take effect.
 */

const NOTIFY_EMAIL = 'hr@pg1restaurants.com';
const SHEET_TITLE = 'PG1 Job Applications';

/** Sheet column order. Add to the end — never reorder, or old rows shift. */
const COLUMNS = [
  ['receivedAt', 'Received'],
  ['firstName', 'First name'],
  ['lastName', 'Last name'],
  ['email', 'Email'],
  ['phone', 'Phone'],
  ['position', 'Position'],
  ['brand', 'Brand'],
  ['startDate', 'Available start'],
  ['location', 'Desired location'],
  ['source', 'How they heard about us'],
  ['referredBy', 'Referred by'],
  ['formerEmployers', 'Former employers'],
  ['about', 'About them'],
];

function props_() {
  return PropertiesService.getScriptProperties();
}

function setup() {
  const p = props_();

  let sheetId = p.getProperty('SHEET_ID');
  if (!sheetId) {
    const ss = SpreadsheetApp.create(SHEET_TITLE);
    const sheet = ss.getSheets()[0];
    sheet.setName('Applications');
    const headers = COLUMNS.map(function (c) { return c[1]; });
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheetId = ss.getId();
    p.setProperty('SHEET_ID', sheetId);
  }

  let secret = p.getProperty('SECRET');
  if (!secret) {
    secret = Utilities.getUuid().replace(/-/g, '');
    p.setProperty('SECRET', secret);
  }

  Logger.log('Sheet:   https://docs.google.com/spreadsheets/d/' + sheetId);
  Logger.log('Notify:  ' + NOTIFY_EMAIL);
  Logger.log('');
  Logger.log('Set these in Vercel:');
  Logger.log('  APPLICATIONS_WEBHOOK_SECRET = ' + secret);
  Logger.log('  APPLICATIONS_WEBHOOK_URL    = (the /exec URL from Deploy)');
}

/** Browser sanity check. Deliberately reveals nothing about applications. */
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'pg1-applications' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function reply_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  // Every failure path must return ok:false. ContentService cannot set an
  // HTTP status, so the website judges success by this field alone — a
  // silent failure here would lose a real application.
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return reply_({ ok: false, error: 'empty request' });
    }

    let body;
    try {
      body = JSON.parse(e.postData.contents);
    } catch (err) {
      return reply_({ ok: false, error: 'invalid JSON' });
    }

    const expected = props_().getProperty('SECRET');
    if (!expected) {
      return reply_({ ok: false, error: 'not configured — run setup()' });
    }
    if (body.secret !== expected) {
      return reply_({ ok: false, error: 'unauthorized' });
    }

    const sheetId = props_().getProperty('SHEET_ID');
    if (!sheetId) {
      return reply_({ ok: false, error: 'no sheet — run setup()' });
    }

    const sheet = SpreadsheetApp.openById(sheetId).getSheetByName('Applications');
    const row = COLUMNS.map(function (c) {
      const v = body[c[0]];
      return v === undefined || v === null ? '' : String(v);
    });
    sheet.appendRow(row);

    notify_(body, sheetId);
    return reply_({ ok: true });
  } catch (err) {
    // The row may or may not have landed. Reporting failure makes the
    // applicant retry, which is recoverable; reporting success is not.
    return reply_({ ok: false, error: String(err) });
  }
}

function notify_(body, sheetId) {
  const name = [body.firstName, body.lastName].filter(String).join(' ');
  const subject = 'Application — ' + name + ' — ' + (body.position || '?') +
    ' (' + (body.brand || '?') + ')';

  const lines = COLUMNS
    .filter(function (c) { return body[c[0]]; })
    .map(function (c) { return c[1] + ': ' + body[c[0]]; });
  lines.push('');
  lines.push('All applications: https://docs.google.com/spreadsheets/d/' + sheetId);

  const options = { name: 'PG1 Careers' };
  // Lets the hiring team reply straight to the applicant.
  if (body.email) options.replyTo = String(body.email);

  // A failed email must not fail the request — the row is already saved,
  // and losing the notification is far better than losing the application.
  try {
    MailApp.sendEmail(NOTIFY_EMAIL, subject, lines.join('\n'), options);
  } catch (err) {
    Logger.log('notify failed: ' + err);
  }
}
