function SheetsConfig_loadEnabledReports(ss) {
  const sheet = ss.getSheetByName('レポート設定');
  if (!sheet) throw new Error('レポート設定シートが見つかりません');

  const values = sheet.getDataRange().getValues();
  const headers = values[0];

  return values.slice(1)
    .map(row => {
      const obj = {};
      headers.forEach((h, i) => obj[h] = row[i]);
      return obj;
    })
    .filter(row => String(row['有効']).toUpperCase() === 'TRUE');
}
