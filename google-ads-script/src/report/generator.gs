function ReportGenerator_copyTemplate(templateId, folderId, fileName) {
  if (!templateId) throw new Error('TEMPLATE_FILE_ID が未設定です');
  if (!folderId) throw new Error('OUTPUT_FOLDER_ID が未設定です');

  const template = DriveApp.getFileById(templateId);
  const folder = DriveApp.getFolderById(folderId);
  const copied = template.makeCopy(fileName, folder);
  return SpreadsheetApp.openById(copied.getId());
}

function ReportGenerator_writeRawSheets(reportSs, data) {
  ReportGenerator_writeJsonRows(reportSs, 'Raw_Account', data.account);
  ReportGenerator_writeJsonRows(reportSs, 'Raw_Campaign', data.campaign);
  ReportGenerator_writeJsonRows(reportSs, 'Raw_AdGroup', data.adGroup);
  ReportGenerator_writeJsonRows(reportSs, 'Raw_Keyword', data.keyword);
  ReportGenerator_writeJsonRows(reportSs, 'Raw_Ad', data.ad);
  ReportGenerator_writeJsonRows(reportSs, 'Raw_SearchTerm', data.searchTerm);
}

function ReportGenerator_writeJsonRows(ss, sheetName, objects) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) sheet = ss.insertSheet(sheetName);
  const rows = objects.map(obj => [JSON.stringify(obj)]);
  RawWriter_write(sheet, ['json'], rows);
}
