function SheetsLogger_appendExecutionSummary(ss, context, results) {
  const sheet = ss.getSheetByName('実行ログ') || ss.insertSheet('実行ログ');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['実行ID', '日時', '処理', 'ステータス', '件数', 'エラー']);
  }

  results.forEach(result => {
    sheet.appendRow([context.runId, new Date(), result.reportId || '', result.status || '', result.count || 0, result.error || '']);
  });
}
