import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import type { ProgressLog, ProgressStatus } from '@/types'

/**
 * member_id + chapter_id -> status 맵. Supabase 미설정 시 호출부가
 * 로컬 상태로 폴백할 수 있도록 isSupabaseConfigured를 함께 export한다.
 */
export async function fetchAllProgressLogs(): Promise<ProgressLog[]> {
  if (!isSupabaseConfigured) return []

  const { data, error } = await supabase.from('progress_logs').select('*')
  if (error) throw error

  return (data ?? []).map((row) => ({
    memberId: row.member_id,
    chapterId: row.chapter_id,
    status: row.status as ProgressStatus,
    updatedAt: row.updated_at,
  }))
}

export async function upsertProgressLog(
  memberId: string,
  chapterId: string,
  status: ProgressStatus
): Promise<void> {
  if (!isSupabaseConfigured) return

  const { error } = await supabase
    .from('progress_logs')
    .upsert(
      { member_id: memberId, chapter_id: chapterId, status, updated_at: new Date().toISOString() },
      { onConflict: 'member_id,chapter_id' }
    )

  if (error) throw error
}
