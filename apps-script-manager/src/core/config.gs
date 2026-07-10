const MANAGER_SHEETS = {
  SYSTEM: 'システム設定',
  ACCOUNTS: 'アカウント管理',
  REPORTS: 'レポート設定',
  HISTORY: 'レポート履歴',
  LOG: '実行ログ'
};

function ManagerConfig_getSystemSettings() {
  const ss = SpreadsheetApp.getActive();
  const sheet = ss.getSheetByName(MANAGER_SHEETS.SYSTEM);
  if (!sheet) throw new Error('システム設定シートが見つかりません');

  const values = sheet.getDataRange().getValues();
  const settings = {};
  values.slice(1).forEach(row => {
    if (row[0]) settings[row[0]] = row[1];
  });
  return settings;
}
