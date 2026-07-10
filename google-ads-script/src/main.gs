const MANAGEMENT_SPREADSHEET_ID = 'TODO_SET_MANAGEMENT_SPREADSHEET_ID';

function main() {
  const runId = Utilities.getUuid();
  const startedAt = new Date();

  Logger.log('Run started: ' + runId);

  const context = {
    runId: runId,
    startedAt: startedAt,
    managementSpreadsheetId: MANAGEMENT_SPREADSHEET_ID
  };

  const settings = CoreConfig_load(context);
  const reports = SheetsConfig_loadEnabledReports(settings.managementSpreadsheet);
  const results = AdsRunner_runReports(context, settings, reports);

  SheetsLogger_appendExecutionSummary(settings.managementSpreadsheet, context, results);

  Logger.log('Run finished: ' + runId);
}
