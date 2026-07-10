function ManagerValidation_validateAll() {
  const ss = SpreadsheetApp.getActive();
  const missing = Object.values(MANAGER_SHEETS).filter(name => !ss.getSheetByName(name));

  if (missing.length) {
    return { ok: false, message: '不足シート: ' + missing.join(', ') };
  }
  return { ok: true, message: '設定チェックOK' };
}
