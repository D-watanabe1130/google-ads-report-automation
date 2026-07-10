function DateUtils_getLastMonthRange(timezone) {
  const now = new Date();
  const firstOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const start = new Date(firstOfThisMonth.getFullYear(), firstOfThisMonth.getMonth() - 1, 1);
  const end = new Date(firstOfThisMonth.getFullYear(), firstOfThisMonth.getMonth(), 0);

  return {
    startDate: Utilities.formatDate(start, timezone, 'yyyy-MM-dd'),
    endDate: Utilities.formatDate(end, timezone, 'yyyy-MM-dd'),
    gaqlStartDate: Utilities.formatDate(start, timezone, 'yyyy-MM-dd'),
    gaqlEndDate: Utilities.formatDate(end, timezone, 'yyyy-MM-dd'),
    yyyymm: Utilities.formatDate(start, timezone, 'yyyyMM')
  };
}
