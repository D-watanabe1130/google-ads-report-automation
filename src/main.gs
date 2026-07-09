/**
 * Google Ads Report Automation
 * Entry point for MCC-level Google Ads Scripts.
 */

function main() {
  const runId = Utilities.getUuid();
  Logger.log(`Run started: ${runId}`);

  // TODO:
  // 1. Load management spreadsheet settings
  // 2. Validate account/report settings
  // 3. Select target Google Ads accounts
  // 4. Fetch raw data
  // 5. Generate report spreadsheets
  // 6. Write execution logs

  Logger.log(`Run finished: ${runId}`);
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('広告レポート')
    .addItem('ダッシュボードを開く', 'showSidebar')
    .addItem('手動実行', 'main')
    .addToUi();
}

function showSidebar() {
  const html = HtmlService.createHtmlOutputFromFile('src/ui/sidebar')
    .setTitle('広告レポート管理');
  SpreadsheetApp.getUi().showSidebar(html);
}
