# 変更履歴

## [Unreleased]

### 変更
- 独立サブドメイン `solotask.gatowostudio.com`（Netlify）として再公開する構成に整理
- `robots.txt` をインデックス許可に変更し、`sitemap.xml` を追加
- `metadataBase` を設定し、実在しない OGP 画像 / 言語別 alternates 参照を除去
- README・要件定義の記述を実装の実態（Next.js + localStorage、Supabase 不使用）に合わせて更新

### 追加予定
- OGP 画像（`og-image.png`）の用意
- オフライン対応の強化
- 統計情報の表示

## [0.1.0] - 2025

### 追加
- プロジェクトの初期設定
- 基本的なタスク管理機能
  - タスクの作成・編集・完了
  - ドラッグ&ドロップでの並び替え（1度に1つだけ表示）
- localStorage によるタスクの永続化
- 日本語 / 英語の多言語対応
- レスポンシブデザイン
