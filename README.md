# SoloTask - 単一タスク集中アプリ

SoloTaskは、「一度に1つのタスクに集中する」というコンセプトで作られたタスク管理アプリケーションです。

## 🌟 特徴

- **単一タスクフォーカス**: 一度に1つのタスクのみを表示
- **シンプルな操作**: 直感的なUIで素早くタスクを管理
- **ドラッグ&ドロップ**: タスクの優先順位を簡単に変更
- **クロスプラットフォーム**: どのデバイスからでもアクセス可能

## 🚀 使用技術

- **フロントエンド**
  - Next.js (App Router)
  - TypeScript
  - Tailwind CSS
  - Zustand (状態管理)

- **バックエンド**
  - Supabase
    - データベース
    - 認証
    - リアルタイム更新

## 🔧 開発環境のセットアップ

1. **リポジトリのクローン**
```bash
git clone https://github.com/TogashiKensuke/solotask.git
cd solotask
```

2. **依存関係のインストール**
```bash
npm install
```

3. **環境変数の設定**
```bash
cp .env.example .env.local
# .env.localを編集して必要な環境変数を設定
```

4. **開発サーバーの起動**
```bash
npm run dev
```

## 📝 環境変数

以下の環境変数が必要です：

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## 🤝 コントリビューション

1. このリポジトリをフォーク
2. 新しいブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add some amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 📜 ライセンス

[MIT License](LICENSE)

## 👥 作者

- [GitHub](https://github.com/TogashiKensuke)

## 🌐 デモ

[SoloTask](https://solotask.vercel.app/)
