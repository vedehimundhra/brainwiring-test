/**
 * Brainwiring Test — response collector.
 *
 * Paste this whole file into a Google Apps Script project bound to the
 * spreadsheet that should hold the responses (Extensions → Apps Script),
 * then deploy it as a web app. Step-by-step instructions are in README.md.
 *
 * The sheet stays private to whoever owns it. "Anyone" access on the web app
 * only means anyone may POST a response into it — it does not let anyone
 * read the sheet.
 */

var SHEET_NAME = 'Responses';

var HEADERS = ['Received', 'Name', 'Gender', 'Scored on', 'Score',
  'Alt score', 'Band', 'A', 'B', 'C', 'Skipped', 'Started', 'Finished']
  .concat(Array.apply(null, {length: 30}).map(function (_, i) {
    return 'Q' + (i + 1);
  }));

/** The test posts here. */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json_({ok: false, error: 'no body'});
    }
    var d = JSON.parse(e.postData.contents);

    // One writer at a time, so two people finishing together cannot land on
    // the same row.
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      sheet_().appendRow(row_(d));
    } finally {
      lock.releaseLock();
    }
    return json_({ok: true});
  } catch (err) {
    return json_({ok: false, error: String(err)});
  }
}

/** Visiting the web-app URL in a browser confirms it is live. */
function doGet() {
  return json_({ok: true, message: 'Brainwiring test endpoint is live.'});
}

/** The sheet, created with its header row the first time it is needed. */
function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

/** One submission as a flat row, in HEADERS order. */
function row_(d) {
  var answers = Array.isArray(d.answers) ? d.answers : [];
  var base = [
    new Date(),
    d.name || '',
    d.gender || '',
    d.scoredOn || '',
    num_(d.score),
    d.altScore === null || d.altScore === undefined ? '' : num_(d.altScore),
    d.band || '',
    num_(d.countA), num_(d.countB), num_(d.countC), num_(d.countSkip),
    d.startedAt || '',
    d.finishedAt || ''
  ];
  for (var i = 0; i < 30; i++) {
    base.push(answers[i] === undefined ? '' : String(answers[i]));
  }
  return base;
}

function num_(v) {
  var n = Number(v);
  return isFinite(n) ? n : '';
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
