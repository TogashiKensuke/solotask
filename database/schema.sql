-- 既存のテーブルを削除（存在する場合）
DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS users;

-- タスクテーブルの作成
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID,  -- 認証済みユーザー用
    anonymous_id TEXT,  -- 未認証ユーザー用
    title TEXT NOT NULL,
    description TEXT,
    is_completed BOOLEAN NOT NULL DEFAULT false,  -- statusをbooleanに変更
    display_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE
);

-- RLSの設定
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- 一時的に全てのアクセスを許可するポリシーを作成
CREATE POLICY "Enable all access for now" ON tasks FOR ALL USING (true);

-- ユーザー情報を管理するテーブル
-- 現在は最小限の情報のみ保持
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- RLSポリシーの更新
DROP POLICY IF EXISTS "Users can only access their own tasks" ON tasks;

CREATE POLICY "Users can only access their own tasks" ON tasks
    FOR ALL USING (
        -- 認証済みユーザーの場合
        (auth.uid() = user_id AND user_id IS NOT NULL) OR
        -- 未認証ユーザーの場合
        (anonymous_id IS NOT NULL AND auth.role() = 'anon')
    ); 