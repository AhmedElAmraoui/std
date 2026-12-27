// Gehört in Google Sheets: Erweiterungen > Apps Script.
// Erwartet im ersten Tabellenblatt die Spalten: Code | Name | Antwort | Zeitpunkt | Link
// "name" ist der Code aus dem persönlichen Link (Spalte A)
function doPost(e) {
  const { name, antwort } = e.parameter;
  if (antwort !== "ja" && antwort !== "nein") return reply("ungültige Antwort");

  // Nur Codes aus der Gästeliste, damit Fremde nichts in die Tabelle schreiben können
  const sheet = SpreadsheetApp.getActive().getSheets()[0];
  const row = sheet.getDataRange().getValues().findIndex(r => r[0] === name) + 1;
  if (!name || row < 2) return reply("unbekannter Name");

  sheet.getRange(row, 3, 1, 2).setValues([[antwort, new Date()]]);
  return reply("ok");
}

function reply(text) {
  return ContentService.createTextOutput(text);
}
