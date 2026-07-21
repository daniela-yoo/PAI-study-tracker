import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

/**
 * .env.local에 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY가 없으면
 * 더미 클라이언트를 반환한다. 호출부는 isSupabaseConfigured로 실사용 여부를
 * 먼저 확인하고, 미설정 시 로컬 상태(in-memory)로 폴백해야 한다.
 */
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
)
