# ADR 0001: Manager GAS and Google Ads Script separation

## Status
Accepted

## Decision

- `apps-script-manager`: 管理スプレッドシート側GAS。UI、設定、ログ、履歴を担当。
- `google-ads-script`: Google広告MCCスクリプト。広告データ取得とレポート生成を担当。
