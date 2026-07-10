function AdsQueries_fetchMonthlyRaw(range) {
  return {
    account: AdsQueries_run(AdsQueries_account12m()),
    campaign: AdsQueries_run(AdsQueries_campaign(range)),
    adGroup: AdsQueries_run(AdsQueries_adGroup(range)),
    keyword: AdsQueries_run(AdsQueries_keyword(range)),
    ad: AdsQueries_run(AdsQueries_ad(range)),
    searchTerm: AdsQueries_run(AdsQueries_searchTerm(range))
  };
}

function AdsQueries_run(query) {
  const rows = [];
  const iterator = AdsApp.search(query);
  while (iterator.hasNext()) rows.push(iterator.next());
  return rows;
}

function AdsQueries_campaign(range) {
  return "SELECT campaign.id, campaign.name, metrics.impressions, metrics.clicks, metrics.ctr, metrics.average_cpc, metrics.cost_micros, metrics.conversions, metrics.conversions_value, metrics.search_impression_share, metrics.search_budget_lost_impression_share, metrics.search_rank_lost_impression_share FROM campaign WHERE segments.date BETWEEN '" + range.gaqlStartDate + "' AND '" + range.gaqlEndDate + "'";
}

function AdsQueries_adGroup(range) {
  return "SELECT campaign.name, ad_group.id, ad_group.name, metrics.impressions, metrics.clicks, metrics.ctr, metrics.average_cpc, metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM ad_group WHERE segments.date BETWEEN '" + range.gaqlStartDate + "' AND '" + range.gaqlEndDate + "'";
}

function AdsQueries_keyword(range) {
  return "SELECT campaign.name, ad_group.name, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, ad_group_criterion.quality_info.quality_score, metrics.impressions, metrics.clicks, metrics.ctr, metrics.average_cpc, metrics.cost_micros, metrics.conversions, metrics.conversions_value, metrics.search_impression_share, metrics.search_budget_lost_impression_share, metrics.search_rank_lost_impression_share FROM keyword_view WHERE segments.date BETWEEN '" + range.gaqlStartDate + "' AND '" + range.gaqlEndDate + "'";
}

function AdsQueries_ad(range) {
  return "SELECT campaign.name, ad_group.name, ad_group_ad.ad.id, ad_group_ad.ad.name, metrics.impressions, metrics.clicks, metrics.ctr, metrics.cost_micros, metrics.conversions FROM ad_group_ad WHERE segments.date BETWEEN '" + range.gaqlStartDate + "' AND '" + range.gaqlEndDate + "'";
}

function AdsQueries_searchTerm(range) {
  return "SELECT campaign.name, ad_group.name, search_term_view.search_term, metrics.impressions, metrics.clicks, metrics.ctr, metrics.cost_micros, metrics.conversions FROM search_term_view WHERE segments.date BETWEEN '" + range.gaqlStartDate + "' AND '" + range.gaqlEndDate + "'";
}

function AdsQueries_account12m() {
  return "SELECT segments.month, metrics.impressions, metrics.clicks, metrics.ctr, metrics.cost_micros, metrics.conversions, metrics.conversions_value FROM customer WHERE segments.month DURING LAST_12_MONTHS";
}
