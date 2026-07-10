function CoreConfig_load(context) {
  if (!context.managementSpreadsheetId || context.managementSpreadsheetId.indexOf('TODO_') === 0) {
    throw new Error('MANAGEMENT_SPREADSHEET_ID が未設定です');
  }

  return {
    managementSpreadsheet: SpreadsheetApp.openById(context.managementSpreadsheetId),
    timezone: 'Asia/Tokyo',
    retryLimit: 3
  };
}
