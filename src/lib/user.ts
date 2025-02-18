import { v4 as uuidv4 } from 'uuid'
import { supabase } from './supabase'

export async function getUserIdentifiers(): Promise<{ userId?: string, anonymousId?: string }> {
  const { data: { user } } = await supabase.auth.getUser()
  
  if (user) {
    return { userId: user.id }
  }

  let localUserId = localStorage.getItem('user_id')
  if (!localUserId) {
    localUserId = uuidv4()
    localStorage.setItem('user_id', localUserId)
  }
  
  return { anonymousId: localUserId }
}

// 現在のユーザーが認証済みかどうかを確認
export async function isAuthenticated(): Promise<boolean> {
  const { data: { user } } = await supabase.auth.getUser()
  return !!user
} 