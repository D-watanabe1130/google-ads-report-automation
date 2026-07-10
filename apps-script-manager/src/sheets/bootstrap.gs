function ManagerBootstrap_createSheets() {
  const ss = SpreadsheetApp.getActive();

  const definitions = {
    'システム設定': ['Key', 'Value', '説明'],
    'アカウント管理': ['実行対象', 'ステータス', '媒体', 'MCC', 'Customer ID', 'Account Name', 'Currency', 'TimeZone', '備考'],
    'レポート設定': ['有効', 'レポートID', 'レポート名', '媒体', 'Customer ID', 'TEMPLATE_FILE_ID', 'OUTPUT_FOLDER_ID', 'レポート種別', 'Gemini', '最新レポートURL', '備考'],
    'レポート履歴': ['実行ID', 'レポートID', '対象年月', '開始日', '終了日', 'URL', 'FileID', '作成日時', 'ステータス'],
    '実行ログ': ['実行ID', '日時', 'レポートID', 'Customer ID', '処理', 'ステータス', 'リトライ回数', '処理時間秒', 'エラー内容', 'QA結果']
  };

  Object.keys(definitions).forEach(name => {
    let sheet = ss.getSheetByName(name);
    if (!sheet) sheet = ss.insertSheet(name);
    if (sheet.getLastRow() === 0) sheet.appendRow(definitions[name]);
  });

  ss.toast('管理シートを作成しました', '広告レポート');
}
