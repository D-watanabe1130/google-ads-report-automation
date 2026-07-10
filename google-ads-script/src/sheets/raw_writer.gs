function RawWriter_write(sheet, headers, rows) {
  sheet.clearContents();
  if (headers && headers.length) sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  if (rows && rows.length) sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
}
