/**
 * Google Apps Script that saves the website's answers into a Google Sheet.
 * Setup steps are in README.md.
 */
const SHEET_NAME = "Answers";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Saved at", "Question", "Answer", "Visit ID", "Browser time", "Device"]);
      sheet.setFrozenRows(1);
    }

    const d = JSON.parse(e.postData.contents);
    sheet.appendRow([
      new Date(),
      clean(d.question),
      clean(d.answer),
      clean(d.session),
      clean(d.time),
      clean(d.ua)
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Keep text short and stop typed answers from being run as spreadsheet formulas.
function clean(v) {
  let s = String(v == null ? "" : v).slice(0, 1000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
