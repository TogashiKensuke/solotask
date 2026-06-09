# 機能要件定義書

> **【ステータス注記 / 2026-06】** 本書はプロジェクト初期（2024年）の構想メモです。
> 現行実装は **Next.js (App Router) + TypeScript + Tailwind CSS + localStorage** によるクライアント完結型で、
> Supabase・認証・サーバDB は採用していません。ホスティングは **Netlify**（`solotask.gatowostudio.com`）です。
> 以降に登場する Supabase / Vercel / `solo-task.com` 等は当時の構想であり、現状とは異なります。

## プロジェクト概要
### 基本情報
- プロジェクト名：SoloTask（ドメイン：solo-task.com）
- 開発環境：Next.js + TypeScript + Supabase

## 解決したい課題
### 課題の定義
- 解決したい問題：複数タスクを登録し、登録したタスクを順番に一つだけ表示したい
- 課題背景：タスクが複数目に入ると作業の邪魔になり、気が散るため
- 解決方法：シンプルに上のタスクから一つづつ表示し、完了ボタンで次のタスクに進む

### 想定ユーザー
- 主なターゲット：自分
- 利用シーン：普段の仕事や個人開発
- 現状の課題：タスクが散らかって集中できない

## 技術スタック
### フロントエンド
- Next.js + TypeScript
- UIライブラリ：未定（TailwindCSS推奨）
- ホスティング：Vercel

### バックエンド
- Supabase
  - Edge Functions
  - Authentication
  - Database
  - Realtime Updates

## 必須機能（MVP）
### タスク管理機能
1. タスク登録
   - タイトル（必須）
   - 説明（任意）
   - 開始日（任意）
   - 期限日（任意）
   - 優先度（任意）

2. タスク表示
   - 一度に1つのタスクのみ表示
   - 優先度順での表示
   - 開始日・期限日の表示

3. タスク操作
   - 完了マーク
   - 次のタスクへの移動
   - タスクの編集

## 将来実装機能
1. アカウント機能
   - ユーザー登録・ログイン
   - 複数端末での同期

2. 外部連携
   - Todoist連携
   - その他タスク管理ツールとの連携

3. 拡張機能
   - タスクの並び替え
   - タグ付け
   - フィルタリング

4. 収益化
   - 非侵襲的な広告表示（タスク表示を妨げない位置に配置）
   - プレミアムプラン（広告非表示）の提供
   - 広告管理システムの導入（Google AdSenseなど）

## 開発環境・ツール
1. 開発ツール
   - VSCode
   - ESLint + Prettier
   - Git/GitHub

2. CI/CD
   - GitHub Actions
   - Vercelの自動デプロイ

3. 監視・分析
   - Vercelアナリティクス
   - Supabaseダッシュボード

## デプロイ構成
1. フロントエンド
   - Vercel（無料プラン）
   - カスタムドメイン：solo-task.com

2. バックエンド/データベース
   - Supabase（無料プラン）
   - 自動バックアップ
   - リアルタイム更新

## データベース設計
### タスクテーブル
- id: UUID (PRIMARY KEY)
- title: TEXT (NOT NULL)
- description: TEXT
- status: VARCHAR(20) (DEFAULT 'pending')
- priority: INTEGER (DEFAULT 0)
- start_date: TIMESTAMP WITH TIME ZONE
- due_date: TIMESTAMP WITH TIME ZONE
- created_at: TIMESTAMP WITH TIME ZONE
- updated_at: TIMESTAMP WITH TIME ZONE
- completed_at: TIMESTAMP WITH TIME ZONE

### ユーザーテーブル（将来実装）
- id: UUID (PRIMARY KEY)
- email: TEXT (UNIQUE, NOT NULL)
- created_at: TIMESTAMP WITH TIME ZONE 