import { createClient } from '@supabase/supabase-js'
import { getUserIdentifiers } from './user'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// 基本的なクライアントを作成
export const supabase = createClient(supabaseUrl, supabaseKey)

// ユーザーIDを含むヘッダー付きのクライアントを取得する関数
export async function getSupabaseClient() {
  const identifiers = await getUserIdentifiers()
  return createClient(supabaseUrl, supabaseKey, {
    global: {
      headers: {
        'user-id': identifiers.userId || identifiers.anonymousId || ''
      }
    }
  })
} 