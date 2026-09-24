/**
 * YR-D lead capture: Google Apps Script web app.
 * Receives leads from yr-d.com (contact, estimate) and the interior landing page,
 * and appends each lead as a row to the "Leads" sheet.
 *
 * Setup: see integrations/google-sheets/README.md
 */
const SHEET_NAME = "Leads";
const NOTIFY_EMAIL = ""; // e.g. "quote@yr-d.com" (leave empty to skip email alerts)

const COLUMNS = [
  "timestamp", "source", "name", "email", "phone", "company",
  "projectType", "area", "location", "tier", "timeline", "budget", "message",
  "page", "referrer", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (data.website) return json({ ok: true }); // honeypot: bots fill hidden "website" field

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);

    const row = COLUMNS.map((k) =>
      k === "timestamp" ? new Date() : String(data[k] == null ? "" : data[k]).slice(0, 2000),
    );
    sheet.appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        `New YR-D lead: ${data.name || "—"} (${data.source || "web"})`,
        COLUMNS.map((k, i) => `${k}: ${row[i]}`).join("\n"),
      );
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json({ ok: true, service: "yrd-leads" });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
