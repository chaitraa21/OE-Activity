/**
 * Horizon College Student Portal — Google Apps Script backend
 *
 * 1. Open the Google Sheet that contains the student records.
 * 2. Extensions > Apps Script; replace the editor contents with this file.
 * 3. Deploy > New deployment > Web app.
 *    Execute as: Me
 *    Who has access: choose the narrowest option that works for your college.
 * 4. Copy the /exec URL into API_URL in index.html and set DEMO_MODE = false.
 *
 * IMPORTANT: A public web-app deployment can expose student information.
 * Roll number + name is a lookup check, NOT secure authentication. For real
 * student records, restrict access to your college Google Workspace or add
 * proper sign-in/authorization before publishing.
 */
function doGet(e) {
  var callback = (e && e.parameter && e.parameter.callback) || "";
  var name = String((e && e.parameter && e.parameter.name) || "").trim().toLowerCase();
  var roll = String((e && e.parameter && e.parameter.roll) || "").trim();
  var payload;

  try {
    if (!name || !roll) {
      payload = { records: [], error: "Enter both student name and roll number." };
    } else {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Student Records");
      if (!sheet) throw new Error('Sheet tab "Student Records" was not found.');
      var values = sheet.getDataRange().getDisplayValues();
      var headerRow = -1;
      var headers = [];
      for (var i = 0; i < values.length; i++) {
        if (values[i].indexOf("Roll No") !== -1 && values[i].indexOf("Student Name") !== -1) {
          headerRow = i;
          headers = values[i].map(function(v) { return String(v).trim(); });
          break;
        }
      }
      if (headerRow < 0) throw new Error('Could not find the "Roll No" and "Student Name" headers.');
      var matches = [];
      for (var r = headerRow + 1; r < values.length; r++) {
        var row = values[r];
        var record = {};
        headers.forEach(function(h, c) { if (h) record[h] = row[c]; });
        if (String(record["Student Name"] || "").trim().toLowerCase() === name &&
            String(record["Roll No"] || "").trim() === roll) {
          matches.push(record);
        }
      }
      payload = { records: matches };
    }
  } catch (err) {
    payload = { records: [], error: err.message || "Unable to read student records." };
  }

  var json = JSON.stringify(payload);
  if (callback && /^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput(callback + "(" + json + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}
