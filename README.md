# SoloTask - 単一タスク集中アプリ

SoloTaskは、「一度に1つのタスクに集中する」というコンセプトで作られたタスク管理アプリケーションです。
登録したタスクを上から1つずつ表示し、完了ボタンで次へ進むことで、目の前の作業だけに集中できます。

🌐 公開URL: <https://solotask.gatowostudio.com>

## 🌟 特徴

- **単一タスクフォーカス**: 一度に1つのタスクのみを表示
- **シンプルな操作**: 直感的なUIで素早くタスクを管理
- **ドラッグ&ドロップ**: タスクの優先順位を簡単に変更
- **プライバシー重視**: タスクデータはすべてブラウザの localStorage に保存し、サーバーへ送信しない
- **多言語対応**: 日本語 / 英語

## 🚀 使用技術

- **Next.js 14**（App Router）
- **TypeScript**
- **Tailwind CSS**
- **@hello-pangea/dnd**（ドラッグ&ドロップ）
- **localStorage**（タスクの永続化。データベース・認証は持たないクライアント完結型）
- **ホスティング**: Netlify（`@netlify/plugin-nextjs`）
- **分析 / 収益化**: Google Analytics 4・Google AdSense

## 🔧 開発環境のセットアップ

```bash
git clone https://github.com/TogashiKensuke/solotask.git
cd solotask
npm install
npm run dev      # http://localhost:3000
```

その他のスクリプト:

```bash
npm run build    # 本番ビルド
npm run start    # ビルド成果物のローカル起動
npm run lint     # ESLint
```

## 📝 環境変数

通常の動作に必須の環境変数はありません（Google Analytics ID・AdSense ID はソースに直接記述）。
任意で以下を設定できます。

| 変数名 | 用途 |
|--------|------|
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console のサイト所有権確認 |

## 🚢 デプロイ

`main` ブランチへのプッシュで Netlify が自動デプロイします（独自ドメイン `solotask.gatowostudio.com`）。
AdSense 用の `public/ads.txt` を同梱しています。

## 📜 ライセンス

[MIT License](LICENSE)

## 👥 作者

- [GitHub](https://github.com/TogashiKensuke)
