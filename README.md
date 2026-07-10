# google-ads-report-automation

Google広告スクリプトとGoogleスプレッドシートを組み合わせた、月次広告レポート自動化システム。

## 構成

```text
google-ads-report-automation/
├── apps-script-manager/     # 管理スプレッドシート側GAS
├── google-ads-script/       # Google広告MCCスクリプト
├── docs/                    # 設計・ADR
├── templates/               # レポートテンプレート関連
└── scripts/                 # 補助スクリプト
```

## 重要

ID・認証情報はコミット禁止。

- Google広告アカウントID
- スプレッドシートID
- フォルダID
- テンプレートID
- OAuth/認証情報
