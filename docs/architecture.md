# Architecture

## 全体構成

```text
管理スプレッドシート（GAS）
  ├─ UI
  ├─ 設定DB
  ├─ 実行ログ
  └─ レポート履歴

Google Ads Scripts（MCC）
  ├─ 管理スプレッドシート読み込み
  ├─ 対象アカウント選択
  ├─ Google広告データ取得
  ├─ テンプレートコピー
  ├─ Rawデータ書き込み
  └─ 品質チェック
```
