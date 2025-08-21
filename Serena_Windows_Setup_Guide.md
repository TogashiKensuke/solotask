# Serena MCP サーバー Windows セットアップガイド

## 概要

Serenaは、LLMを強力なコーディングエージェントに変換するためのMCP（Model Context Protocol）サーバーです。Language Server Protocol（LSP）を活用して、コードの意味的理解と編集機能を提供します。

## 前提条件

### 必要なソフトウェア
- **Python 3.11** (3.12未満)
- **uv** (Pythonパッケージマネージャー)
- **Claude CLI** (インストール済み)
- **Git** (リポジトリクローン用)

### uvのインストール確認
```bash
uv --version
```

## セットアップ手順

### 1. Serenaリポジトリのクローン

既にクローン済みの場合は、この手順をスキップできます。

```bash
git clone https://github.com/oraios/serena
cd serena
```

### 2. Serenaの依存関係インストール

```bash
cd C:\Dev\serena
uv sync
```

### 3. Serena設定ファイルの生成

初回実行時に設定ファイルが自動生成されます：

```bash
# 一時的にサーバーを起動して設定ファイルを生成
timeout 10 uv run serena start-mcp-server
```

設定ファイルの場所：`C:\Users\[ユーザー名]\.serena\serena_config.yml`

### 4. Claude CLIへのMCPサーバー追加

```bash
claude mcp add serena -- uv run --directory "C:\Dev\serena" serena start-mcp-server
```

### 5. 設定の確認

```bash
# MCPサーバーリストを確認
claude mcp list

# Serenaサーバーの詳細確認
claude mcp get serena
```

## Serena設定ファイル（serena_config.yml）の主要設定

```yaml
# GUI関連設定
gui_log_window: false              # GUIログウィンドウ（Windows推奨：false）
web_dashboard: true                # Webダッシュボード有効化
web_dashboard_open_on_launch: true # 起動時ブラウザ自動起動

# ログ設定
log_level: 20                      # ログレベル（20=INFO）
trace_lsp_communication: false    # LSP通信トレース

# ツール設定
tool_timeout: 240                  # ツール実行タイムアウト（秒）
excluded_tools: []                 # 除外ツール一覧
included_optional_tools: []        # 有効化するオプションツール

# 統計・監視
record_tool_usage_stats: false    # ツール使用統計記録
```

## 基本的な使用方法

### 1. 新しいClaudeセッションでSerenaを使用

```bash
# 新しいプロジェクトディレクトリで
claude "Show me available Serena tools and activate this project"
```

### 2. プロジェクトのアクティベーション

Claudeに以下のようにリクエストします：

```
"C:\Path\To\Your\Project のプロジェクトをアクティベートしてください"
```

### 3. プロジェクトのインデックス作成（大規模プロジェクト推奨）

```bash
cd /path/to/your/project
uvx --from git+https://github.com/oraios/serena serena project index
```

## Serenaの主要ツール

### ファイル操作ツール
- `read_file` - ファイル読み込み
- `create_text_file` - ファイル作成
- `list_dir` - ディレクトリ一覧
- `search_for_pattern` - パターン検索

### コード解析ツール
- `get_symbols_overview` - シンボル概要取得
- `find_symbol` - シンボル検索
- `find_referencing_symbols` - 参照シンボル検索
- `replace_symbol_body` - シンボル定義置換

### プロジェクト管理ツール
- `activate_project` - プロジェクトアクティベーション
- `onboarding` - プロジェクトオンボーディング
- `write_memory` / `read_memory` - メモリ管理

### 実行・デバッグツール
- `execute_shell_command` - シェルコマンド実行
- `restart_language_server` - Language Server再起動

## 使用例

### プロジェクト分析の例

```
"このプロジェクトの構造を分析して、主要なコンポーネントとその関係性を説明してください"
```

### コード修正の例

```
"calculate_total 関数を見つけて、エラーハンドリングを追加してください"
```

### テスト実行の例

```
"プロジェクトのテストを実行して、失敗したテストがあれば修正してください"
```

## トラブルシューティング

### 1. MCPサーバーが接続されない場合

```bash
# サーバー状態確認
claude mcp list

# サーバー削除と再追加
claude mcp remove serena
claude mcp add serena -- uv run --directory "C:\Dev\serena" serena start-mcp-server
```

### 2. Language Serverエラーの場合

```bash
# Serenaの設定でLSP通信トレースを有効化
trace_lsp_communication: true
```

### 3. パフォーマンス問題

大規模プロジェクトでは事前インデックス作成を推奨：

```bash
uvx --from git+https://github.com/oraios/serena serena project index
```

### 4. ツールタイムアウト

`serena_config.yml`でタイムアウト値を調整：

```yaml
tool_timeout: 600  # 10分に延長
```

## プロジェクト固有の設定

各プロジェクトに`.serena/project.yml`ファイルを作成して、プロジェクト固有の設定が可能：

```yaml
name: "my_project"
read_only: false          # 読み取り専用モード
excluded_tools: []        # プロジェクト固有の除外ツール
included_optional_tools: []
```

## セキュリティ考慮事項

1. **Shell実行ツール**: `execute_shell_command`は任意のコマンド実行が可能
2. **読み取り専用モード**: 解析のみの場合は`read_only: true`を設定
3. **ツール除外**: 不要なツールは`excluded_tools`で無効化

## Webダッシュボード

Serena起動時に以下のURLでダッシュボードにアクセス可能：
- デフォルト: `http://localhost:24282/dashboard/`
- 複数インスタンス実行時: ポート24283、24284等を使用

ダッシュボードでは以下が確認できます：
- リアルタイムログ
- ツール使用統計（有効化時）
- サーバー停止機能

## パフォーマンス最適化

### 1. プロジェクトインデックス
```bash
serena project index
```

### 2. メモリ管理
重要な情報をメモリに保存してコンテキスト効率化：
```
"この分析結果をメモリに保存してください"
```

### 3. モード切り替え
タスクに応じてモードを切り替え：
- `planning`: 計画・分析フェーズ
- `editing`: コード編集フェーズ
- `one-shot`: 単発タスク

## サポート対応言語

### 完全サポート
- Python
- TypeScript/JavaScript
- PHP
- Go
- Rust
- C#
- Java
- Clojure
- C/C++

### 実験的サポート
- Elixir（Windows非対応）
- Ruby（未テスト）
- Kotlin（未テスト）
- Dart（未テスト）

## 更新とメンテナンス

### Serenaの更新
```bash
cd C:\Dev\serena
git pull
uv sync
```

### 設定のバックアップ
重要な設定ファイル：
- `C:\Users\[ユーザー名]\.serena\serena_config.yml`
- `C:\Users\[ユーザー名]\.claude.json`

## 関連リンク

- **公式リポジトリ**: https://github.com/oraios/serena
- **ドキュメント**: プロジェクトのREADME.md
- **問題報告**: GitHubのIssuesセクション

## まとめ

Serenaを使用することで、Claude CodeのようなLLMベースのコーディングエージェントを、より強力で効率的なツールに変換できます。Language Serverを活用した意味的コード理解により、大規模プロジェクトでも高精度なコード操作が可能になります。

このガイドに従ってセットアップを完了すれば、あなたのコーディングワークフローが大幅に改善されるでしょう。