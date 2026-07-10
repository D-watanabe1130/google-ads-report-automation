function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('広告レポート')
    .addItem('ダッシュボードを開く', 'showSidebar')
    .addSeparator()
    .addItem('管理シート作成', 'ManagerBootstrap_createSheets')
    .addItem('設定チェック', 'Manager_validateSettings')
    .addToUi();
}

function showSidebar() {
  const html = HtmlService.createHtmlOutputFromFile('ui/sidebar')
    .setTitle('広告レポート管理');
  SpreadsheetApp.getUi().showSidebar(html);
}

function Manager_validateSettings() {
  const result = ManagerValidation_validateAll();
  SpreadsheetApp.getActive().toast(result.message, '広告レポート');
}
