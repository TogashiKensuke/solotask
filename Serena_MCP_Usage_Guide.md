# Serena MCPサーバー 使用手順書

## 概要
Serena MCPサーバーは一度インストール・設定すれば、どのプロジェクトでも使用可能です。
このガイドでは、別プロジェクトでSerenaを使用する手順を説明します。

## 前提条件
- ✅ Serena MCPサーバーがインストール済み（`C:\Dev\serena`）
- ✅ Claude CLIにSerenaが登録済み（`claude mcp list`で確認）
- ✅ uvがインストール済み

## 新規プロジェクトでSerenaを使用する手順

### ステップ1: プロジェクトディレクトリへ移動
```bash
cd C:\Path\To\Your\Project
```

### ステップ2: Claudeセッションを開始
```bash
# 通常の起動
claude

# またはMCPデバッグモードで起動（トラブルシューティング用）
claude --mcp-debug
```

### ステップ3: プロジェクトのアクティベーション
Claudeに以下のようにリクエスト：
```
"SerenaでこのプロジェクトC:\Path\To\Your\Projectをアクティベートしてください"
```

または、直接的に：
```
"Activate this project using Serena tools"
```

### ステップ4: プロジェクト構造の確認（オプション）
```
"Serenaを使ってプロジェクトの構造を分析してください"
```

## 大規模プロジェクトの場合（推奨）

### 事前インデックス作成
プロジェクトが大規模な場合、事前にインデックスを作成すると高速化されます：

```bash
cd C:\Path\To\Your\Project
uvx --from git+https://github.com/oraios/serena serena project index
```

これにより、`.serena/`ディレクトリにインデックスファイルが作成されます。

## プロジェクト固有の設定（オプション）

### `.serena/project.yml`の作成
プロジェクトルートに`.serena/project.yml`を作成して、プロジェクト固有の設定が可能：

```yaml
name: "my_project_name"
read_only: false                    # 読み取り専用モード
excluded_tools:                     # 除外するツール
  - "execute_shell_command"         # シェル実行を無効化（セキュリティ）
included_optional_tools: []         # 追加で有効化するツール
```

## よく使うSerenaコマンドの例

### 1. コード解析
```
"Serenaでこのプロジェクトの主要なクラスとその関係性を分析してください"
```

### 2. シンボル検索
```
"Serenaを使ってhandleSubmit関数の定義を見つけてください"
```

### 3. リファクタリング
```
"SerenaでgetUserData関数の名前をfetchUserDataに変更してください"
```

### 4. 依存関係分析
```
"Serenaでこのモジュールが依存している他のモジュールを調べてください"
```

### 5. テスト実行
```
"Serenaのexecute_shell_commandを使ってテストを実行してください"
```

## トラブルシューティング

### Serenaが使えない場合

#### 1. MCPサーバーの状態確認
```bash
claude mcp list
```
「✓ Connected」が表示されているか確認

#### 2. サーバーの再起動
```bash
# 一度削除
claude mcp remove serena

# 再度追加
claude mcp add serena -- uv run --directory "C:\Dev\serena" serena start-mcp-server
```

#### 3. 手動でのテスト
```bash
# Serenaサーバーを直接起動してテスト
cd C:\Dev\serena
timeout 10 uv run serena start-mcp-server
```

### Language Serverエラーの場合

プロジェクトに応じたLanguage Serverがインストールされているか確認：

- **TypeScript/JavaScript**: `npm install -g typescript typescript-language-server`
- **Python**: `pip install python-lsp-server`
- **Go**: `go install golang.org/x/tools/gopls@latest`
- **Rust**: `rustup component add rust-analyzer`

## パフォーマンス最適化Tips

### 1. 不要なツールの除外
使わないツールは`.serena/project.yml`で除外：
```yaml
excluded_tools:
  - "write_memory"
  - "read_memory"
```

### 2. タイムアウト調整
重い処理の場合、`~/.serena/serena_config.yml`で調整：
```yaml
tool_timeout: 600  # 10分に延長
```

### 3. モード切り替え
タスクに応じてモードを指定：
- `planning` - 分析・計画時
- `editing` - コード編集時
- `one-shot` - 単発タスク

## チェックリスト

新規プロジェクトでSerenaを使用する際のチェックリスト：

- [ ] プロジェクトディレクトリに移動
- [ ] `claude mcp list`でSerenaが接続されているか確認
- [ ] Claudeセッションを開始
- [ ] プロジェクトをアクティベート
- [ ] 必要に応じてインデックス作成
- [ ] プロジェクト固有の設定ファイル作成（オプション）

## セキュリティ注意事項

### 読み取り専用モード
コードレビューのみの場合：
```yaml
# .serena/project.yml
read_only: true
```

### シェル実行の制限
本番環境や重要なプロジェクトでは：
```yaml
excluded_tools:
  - "execute_shell_command"
```

## まとめ

Serenaは一度セットアップすれば、どのプロジェクトでも以下の簡単な手順で使用可能：

1. **プロジェクトディレクトリへ移動**
2. **`claude`コマンドでセッション開始**
3. **「Serenaでプロジェクトをアクティベート」とリクエスト**
4. **Serenaの強力なツールを活用**

大規模プロジェクトでは事前インデックス作成を推奨します。
セキュリティが重要な場合は、プロジェクト固有の設定で制限を加えてください。

## 関連ドキュメント

- **セットアップガイド**: `C:\Users\dekka\Serena_Windows_Setup_Guide.md`
- **公式リポジトリ**: https://github.com/oraios/serena
- **MCP仕様**: https://modelcontextprotocol.io/