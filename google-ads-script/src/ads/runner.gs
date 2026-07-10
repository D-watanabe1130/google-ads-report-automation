function AdsRunner_runReports(context, settings, reports) {
  const results = [];
  const range = DateUtils_getLastMonthRange(settings.timezone);

  reports.forEach(report => {
    const reportId = report['レポートID'];
    const customerId = String(report['Customer ID']).replace(/-/g, '');

    try {
      Retry_run(function() {
        AdsRunner_runSingleReport(context, settings, report, range, customerId);
      }, settings.retryLimit, reportId);
      results.push({ reportId: reportId, status: 'SUCCESS', count: 1 });
    } catch (e) {
      results.push({ reportId: reportId, status: 'ERROR', count: 0, error: e.message });
    }
  });

  return results;
}

function AdsRunner_runSingleReport(context, settings, report, range, customerId) {
  const accountIter = AdsManagerApp.accounts().withIds([customerId]).get();
  if (!accountIter.hasNext()) throw new Error('対象アカウントが見つかりません: ' + customerId);

  const account = accountIter.next();
  AdsManagerApp.select(account);

  const data = AdsQueries_fetchMonthlyRaw(range);
  const fileName = range.startDate + '-' + range.endDate + '_' + account.getName() + '_SponsoredAdsListing';

  const reportFile = ReportGenerator_copyTemplate(report['TEMPLATE_FILE_ID'], report['OUTPUT_FOLDER_ID'], fileName);
  ReportGenerator_writeRawSheets(reportFile, data);
}
