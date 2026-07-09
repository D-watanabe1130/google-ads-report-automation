# Architecture

## 全体構成

Google広告スクリプト（MCC）
→ 管理スプレッドシート
→ Rawデータスプレッドシート
→ アカウント別提出レポート

## 主な責務

- src/core: 設定、ログ、リトライ、バリデーション
- src/ads: Google広告データ取得
- src/sheets: スプレッドシート読み書き
- src/report: レポート生成
- src/quality: 整合性チェック
- src/ui: サイドバー・メニュー
